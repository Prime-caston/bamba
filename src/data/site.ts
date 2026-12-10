export type GalleryPage = {
  src: string;
  alt: string;
};

export type GalleryCategory = {
  label: string;
  pages: GalleryPage[];
};

export type TypographyStudy = {
  src: string;
  alt: string;
};

export type SiteSettings = {
  brandMark: string;
  brandNameLine1: string;
  brandNameLine2: string;
  navWork: string;
  navProjects: string;
  navAbout: string;
  navBrioche: string;
  menuSelectedWork: string;
  menuBrioche: string;
  menuTypography: string;
  heroEyebrow: string;
  heroLine1: string;
  heroLine2Prefix: string;
  heroAccent: string;
  heroLine3: string;
  heroIntro: string;
  heroLink: string;
  marqueeItems: string[];
  workEyebrow: string;
  workTitleLine1: string;
  workTitleLine2: string;
  workAside: string;
  carouselHint: string;
  paginationLabel: string;
  briocheEyebrow: string;
  briocheTitleLine1: string;
  briocheTitleLine2: string;
  briocheDescription: string;
  briocheProjectLabel: string;
  typeEyebrow: string;
  typeTitleLine1: string;
  typeTitleLine2: string;
  typeDescription: string;
  aboutEyebrow: string;
  aboutTitleLine1: string;
  aboutTitleLine2: string;
  aboutBody: string;
  aboutBackLink: string;
  aboutSignoffLeft: string;
  aboutSignoffRight: string;
  footerTagline: string;
  footerSelectedWork: string;
};

export const defaultSiteSettings: SiteSettings = {
  brandMark: "B.",
  brandNameLine1: "BAMBA",
  brandNameLine2: "VISUAL DESIGN",
  navWork: "Work",
  navProjects: "Projects",
  navAbout: "About",
  navBrioche: "Brioche work",
  menuSelectedWork: "Selected work",
  menuBrioche: "Brioche",
  menuTypography: "Typography",
  heroEyebrow: "Independent graphic designer",
  heroLine1: "Good ideas",
  heroLine2Prefix: "deserve",
  heroAccent: "good",
  heroLine3: "design.",
  heroIntro: "Thoughtful visuals for brands with something to say.",
  heroLink: "Explore selected work",
  marqueeItems: [
    "Visual identity",
    "Campaigns",
    "Typography",
    "Good ideas, made visible",
  ],
  workEyebrow: "01 / THE WORK",
  workTitleLine1: "A few things",
  workTitleLine2: "made with feeling.",
  workAside:
    "A selection of campaign, identity, apparel, and type-led work. Use the arrows to move through the collection.",
  carouselHint: "Take a look around",
  paginationLabel: "Selected work",
  briocheEyebrow: "02 / A little hospitality",
  briocheTitleLine1: "A seat at",
  briocheTitleLine2: "the table.",
  briocheDescription:
    "Social campaign and menu design for Brioche. Browse each category and page right here.",
  briocheProjectLabel: "BRIOCHE / CAMPAIGN + MENU",
  typeEyebrow: "In between the briefs",
  typeTitleLine1: "Type, with",
  typeTitleLine2: "a little attitude!",
  typeDescription:
    "A few self-initiated experiments. Because sometimes a good typeface and a good thought are all you need.",
  aboutEyebrow: "03 / A LITTLE ABOUT",
  aboutTitleLine1: "Clear ideas.",
  aboutTitleLine2: "Distinct voice.",
  aboutBody:
    "I’m a graphic designer drawn to work that feels clear, considered, and a little unexpected. From a tiny logo to a full campaign, I like finding the one idea that makes a design feel unmistakably itself.",
  aboutBackLink: "Back to the top",
  aboutSignoffLeft: "MADE WITH INTENTION",
  aboutSignoffRight: "AND A LITTLE PLAY",
  footerTagline: "Good ideas deserve good design.",
  footerSelectedWork: "Selected work",
};

export const defaultBriocheCategories: GalleryCategory[] = [
  {
    label: "Social campaign",
    pages: [
      {
        src: "/work/brioche-social-1.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with cherries and coffee",
      },
      {
        src: "/work/brioche-social-2.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with coffee and an orange drink",
      },
      {
        src: "/work/brioche-social-3.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with coffee and a fruit drink",
      },
    ],
  },
  {
    label: "Catering menu",
    pages: [
      {
        src: "/work/brioche-menu-1.jpg",
        alt: "Brioche catering menu page with a selection of savory dishes and prices",
      },
      {
        src: "/work/brioche-menu-2.jpg",
        alt: "Brioche catering menu page featuring small plates and catering selections",
      },
      {
        src: "/work/brioche-menu-3.jpg",
        alt: "Brioche catering menu page with additional dishes and menu prices",
      },
      {
        src: "/work/brioche-menu-4.jpg",
        alt: "Brioche catering menu page with pastry and beverage selections",
      },
    ],
  },
];

export const defaultTypographyStudies: TypographyStudy[] = [
  {
    src: "/work/yesterday-today-tomorrow.png",
    alt: "Typography artwork crossing out Yesterday and Tomorrow to emphasize Today",
  },
  {
    src: "/work/from-other-point-of-view.png",
    alt: "Upside-down white typography on a black background",
  },
  {
    src: "/work/today-artboard.png",
    alt: "Black typography on a white background reading Yesterday, Now, Tomorrow",
  },
  {
    src: "/work/fets-luck.png",
    alt: "Yellow typography on a charcoal background reading Fet's Luck",
  },
];
