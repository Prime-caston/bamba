import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Bamba content")
    .items([
      S.listItem()
        .title("Portfolio page")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("portfolioSettings")
            .title("Portfolio page"),
        ),
      S.divider(),
      S.documentTypeListItem("project").title("Selected work"),
    ]);
