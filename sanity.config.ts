import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { ebookType } from "./sanity/schemaTypes/ebook";

export default defineConfig({
  name: "default",
  title: "Nutrición Innovadora · Mariela Barruti",
  projectId: "kvr3tno0",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: [ebookType],
  },
});
