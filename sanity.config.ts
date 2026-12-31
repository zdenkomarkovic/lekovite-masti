"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { product } from "./sanity/schema";
import { homeGallery, homeUses } from "./sanity/home-schema";

// po jedan dokument: ne mogu da se dodaju, dupliraju ni brišu
const singletons = [homeUses, homeGallery];
const isSingleton = (type: string) => singletons.some((s) => s.name === type);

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
          .items([
            S.documentTypeListItem("product").title("Proizvodi"),
            S.divider(),
            ...singletons.map((s) =>
              S.listItem()
                .title(s.title ?? s.name)
                .id(s.name)
                .child(S.document().schemaType(s.name).documentId(s.name))
            ),
          ]),
    }),
  ],
  schema: {
    types: [product, homeUses, homeGallery],
    templates: (templates) => templates.filter((t) => !isSingleton(t.schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      isSingleton(schemaType)
        ? actions.filter((a) => a.action && ["publish", "discardChanges", "restore"].includes(a.action))
        : actions,
  },
});
