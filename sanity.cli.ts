import { loadEnvConfig } from "@next/env";
import { defineCliConfig } from "sanity/cli";

loadEnvConfig(process.cwd());

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET before using the Sanity CLI.",
  );
}

process.env.SANITY_STUDIO_PROJECT_ID = projectId;
process.env.SANITY_STUDIO_DATASET = dataset;

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: {
    appId: "hkxijfgsa2evk36t05g747q8",
    autoUpdates: true,
  },
});
