"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { product } from "./sanity/schema";

export default defineConfig({
  name: "lekovite-masti",
  title: "Lekovite masti",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Sadržaj")
          .items([S.documentTypeListItem("product").title("Proizvodi")]),
    }),
  ],
  schema: { types: [product] },
});
