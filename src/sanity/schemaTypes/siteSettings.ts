import { defineField, defineType } from "sanity";

const textField = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    type: "string",
    group,
    validation: (rule) => rule.required(),
  });

const imageItems = (name: string, title: string, group?: string) =>
  defineField({
    name,
    title,
    type: "array",
    group,
    validation: (rule) => rule.min(1),
    of: [
      {
        type: "object",
        fields: [
          defineField({
            name: "image",
            title: "Artwork",
            type: "image",
            options: { hotspot: true },
            validation: (rule) => rule.required(),
          }),
          defineField({
            name: "alt",
            title: "Image description (accessibility)",
            type: "string",
            validation: (rule) => rule.required(),
          }),
        ],
        preview: {
          select: { title: "alt", media: "image" },
        },
      },
    ],
  });

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Portfolio page content",
  type: "document",
  groups: [
    { name: "navigation", title: "Navigation" },
    { name: "hero", title: "Opening section" },
    { name: "work", title: "Selected work section" },
    { name: "brioche", title: "Brioche section" },
    { name: "typography", title: "Typography section" },
    { name: "about", title: "About section" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    textField("brandMark", "Logo mark", "navigation"),
    textField("brandNameLine1", "Brand name", "navigation"),
    textField("brandNameLine2", "Brand descriptor", "navigation"),
    textField("navWork", "Work link", "navigation"),
    textField("navProjects", "Projects menu", "navigation"),
    textField("navAbout", "About link", "navigation"),
    textField("navBrioche", "Brioche link", "navigation"),
    textField("menuSelectedWork", "Selected work menu item", "navigation"),
    textField("menuBrioche", "Brioche menu item", "navigation"),
    textField("menuTypography", "Typography menu item", "navigation"),
    textField("heroEyebrow", "Eyebrow", "hero"),
    textField("heroLine1", "Headline, line 1", "hero"),
    textField("heroLine2Prefix", "Headline, line 2 (before accent)", "hero"),
    textField("heroAccent", "Headline, accent word", "hero"),
    textField("heroLine3", "Headline, line 3", "hero"),
    textField("heroIntro", "Introduction", "hero"),
    textField("heroLink", "Work link label", "hero"),
    defineField({
      name: "marqueeItems",
      title: "Moving keywords",
      type: "array",
      of: [{ type: "string" }],
      group: "hero",
      validation: (rule) => rule.min(1),
    }),
    textField("workEyebrow", "Eyebrow", "work"),
    textField("workTitleLine1", "Heading, line 1", "work"),
    textField("workTitleLine2", "Heading, line 2", "work"),
    textField("workAside", "Section description", "work"),
    textField("carouselHint", "Carousel hint", "work"),
    textField("paginationLabel", "Carousel label", "work"),
    textField("briocheEyebrow", "Eyebrow", "brioche"),
    textField("briocheTitleLine1", "Heading, line 1", "brioche"),
    textField("briocheTitleLine2", "Heading, line 2", "brioche"),
    textField("briocheDescription", "Section description", "brioche"),
    textField("briocheProjectLabel", "Project label", "brioche"),
    defineField({
      name: "briocheCategories",
      title: "Gallery categories and pages",
      type: "array",
      group: "brioche",
      validation: (rule) => rule.min(1),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Category name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            imageItems("pages", "Gallery pages"),
          ],
          preview: {
            select: { title: "label", media: "pages.0.image" },
          },
        },
      ],
    }),
    textField("typeEyebrow", "Eyebrow", "typography"),
    textField("typeTitleLine1", "Heading, line 1", "typography"),
    textField("typeTitleLine2", "Heading, line 2", "typography"),
    textField("typeDescription", "Section description", "typography"),
    imageItems("typographyStudies", "Artwork", "typography"),
    textField("aboutEyebrow", "Eyebrow", "about"),
    textField("aboutTitleLine1", "Heading, line 1", "about"),
    textField("aboutTitleLine2", "Heading, line 2", "about"),
    defineField({
      name: "aboutBody",
      title: "About text",
      type: "text",
      rows: 5,
      group: "about",
    }),
    textField("aboutBackLink", "Back link", "about"),
    textField("aboutSignoffLeft", "Left sign-off", "about"),
    textField("aboutSignoffRight", "Right sign-off", "about"),
    textField("footerTagline", "Footer tagline", "footer"),
    textField("footerSelectedWork", "Footer link", "footer"),
  ],
  preview: {
    prepare: () => ({ title: "Portfolio page content" }),
  },
});
