import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { loadEnvConfig } from "@next/env";
import { createClient } from "next-sanity";
import { projects } from "../src/data/projects";
import {
  defaultBriocheCategories,
  defaultSiteSettings,
  defaultTypographyStudies,
} from "../src/data/site";

loadEnvConfig(process.cwd());

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN in .env.local before seeding.",
  );
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2025-01-01",
  useCdn: false,
});

const uploadedAssets = new Map<string, string>();

async function uploadImage(src: string): Promise<string> {
  const cachedAssetId = uploadedAssets.get(src);
  if (cachedAssetId) return cachedAssetId;

  const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  if (!existsSync(filePath)) {
    throw new Error(`Cannot seed missing local artwork: ${filePath}`);
  }

  const asset = await client.assets.upload("image", createReadStream(filePath), {
    filename: path.basename(filePath),
  });
  uploadedAssets.set(src, asset._id);
  return asset._id;
}

async function imageReference(src: string) {
  return {
    _type: "image" as const,
    asset: {
      _type: "reference" as const,
      _ref: await uploadImage(src),
    },
  };
}

async function seed() {
  const settings = {
    _id: "portfolioSettings",
    _type: "siteSettings",
    ...defaultSiteSettings,
    briocheCategories: await Promise.all(
      defaultBriocheCategories.map(async (category, categoryIndex) => ({
        _type: "object",
        _key: `category-${categoryIndex + 1}`,
        label: category.label,
        pages: await Promise.all(
          category.pages.map(async (page, pageIndex) => ({
            _type: "object",
            _key: `page-${pageIndex + 1}`,
            alt: page.alt,
            image: await imageReference(page.src),
          })),
        ),
      })),
    ),
    typographyStudies: await Promise.all(
      defaultTypographyStudies.map(async (study, index) => ({
        _type: "object",
        _key: `study-${index + 1}`,
        alt: study.alt,
        image: await imageReference(study.src),
      })),
    ),
  };

  await client.createOrReplace(settings);

  for (const [index, project] of projects.entries()) {
    const imageName = path.basename(project.image).replace(/\.[^.]+$/, "");
    await client.createOrReplace({
      _id: `project-${imageName}`,
      _type: "project",
      title: project.title,
      client: project.client,
      category: project.category,
      image: await imageReference(project.image),
      alt: project.alt,
      description: project.description,
      tone: project.tone,
      order: index + 1,
    });
  }

  console.log(
    `Seeded portfolio content and ${uploadedAssets.size} artwork assets into Sanity dataset "${dataset}".`,
  );
}

seed().catch((error: unknown) => {
  console.error("Sanity seed failed:", error);
  process.exitCode = 1;
});
