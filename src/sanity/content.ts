import { projects as defaultProjects } from "@/data/projects";
import {
  defaultBriocheCategories,
  defaultSiteSettings,
  defaultTypographyStudies,
  type GalleryCategory,
  type SiteSettings,
  type TypographyStudy,
} from "@/data/site";
import { isSanityConfigured, sanityClient } from "./client";

export type PortfolioProject = (typeof defaultProjects)[number];

export type PortfolioContent = {
  settings: SiteSettings;
  projects: PortfolioProject[];
  briocheCategories: GalleryCategory[];
  typographyStudies: TypographyStudy[];
};

const settingsQuery = `*[_type == "siteSettings" && _id == "portfolioSettings"][0] {
  ...,
  "briocheCategories": briocheCategories[]{
    label,
    "pages": pages[]{ alt, "src": image.asset->url }
  },
  "typographyStudies": typographyStudies[]{ alt, "src": image.asset->url }
}`;

const projectsQuery = `*[_type == "project"] | order(order asc) {
  title, client, category, alt, description, tone,
  "image": image.asset->url
}`;

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (!isSanityConfigured || !sanityClient) {
    return {
      settings: defaultSiteSettings,
      projects: defaultProjects,
      briocheCategories: defaultBriocheCategories,
      typographyStudies: defaultTypographyStudies,
    };
  }

  const [settings, projects] = await Promise.all([
    sanityClient.fetch<Partial<SiteSettings> & {
      briocheCategories?: GalleryCategory[];
      typographyStudies?: TypographyStudy[];
    } | null>(settingsQuery, {}, { next: { revalidate: 60 } }),
    sanityClient.fetch<PortfolioProject[]>(projectsQuery, {}, { next: { revalidate: 60 } }),
  ]);

  if (!settings || projects.length === 0) {
    throw new Error(
      "Sanity is configured, but the portfolio content is missing. Run the Sanity seed command described in README.md.",
    );
  }

  const briocheCategories = settings.briocheCategories ?? [];
  const typographyStudies = settings.typographyStudies ?? [];
  if (
    briocheCategories.length === 0 ||
    briocheCategories.some((category) => category.pages.length === 0) ||
    typographyStudies.length === 0
  ) {
    throw new Error(
      "Sanity portfolio content is incomplete. Add Brioche gallery pages and typography artwork in the Studio.",
    );
  }

  return {
    settings: { ...defaultSiteSettings, ...settings },
    projects,
    briocheCategories,
    typographyStudies,
  };
}
