import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
const apiVersion = "2026-06-01";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "ex2of3t7";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "compengsoc",
  title: "CompEngSoc CMS",
  projectId,
  dataset,
  basePath: "/studio",

  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],

  schema: { types: schemaTypes },
});

