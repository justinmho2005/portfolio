export type ExperiencePhoto = {
  src: string;
  alt: string;
  portrait?: { src: string; alt: string };
  credit?: string;
  source?: string;
};

export const experiencePhotos: Record<string, ExperiencePhoto> = {
  "Fresenius Medical Care": {
    src: "https://images.squarespace-cdn.com/content/v1/583c5b2dc534a59807b4b9c4/1480363877060-7MHOUMM6AYUQGX3BRMHH/NxStage_-%C2%ACSarahYoung2012_20.jpg",
    alt: "Workspace from Riverwalk's NxStage photo gallery in Lawrence",
    credit: "NxStage workplace photo · Riverwalk gallery",
    source: "https://jaime-chemaly-3fla.squarespace.com/",
  },
  "Charles River Development": {
    src: "/charles-river-office.webp",
    alt: "Charles River signage above the glass entrance at 700 District Avenue in Burlington",
    portrait: {
      src: "/charles-river-experience.webp",
      alt: "Justin Ho beside the Charles River logo and A State Street Company sign on a navy wall",
    },
  },
};
