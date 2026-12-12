export type ExperiencePhoto = {
  src: string;
  alt: string;
  credit: string;
  source: string;
};

export const experiencePhotos: Record<string, ExperiencePhoto> = {
  "Fresenius Medical Care": {
    src: "https://images.squarespace-cdn.com/content/v1/583c5b2dc534a59807b4b9c4/1480363877060-7MHOUMM6AYUQGX3BRMHH/NxStage_-%C2%ACSarahYoung2012_20.jpg",
    alt: "Workspace from Riverwalk's NxStage photo gallery in Lawrence",
    credit: "NxStage workplace photo · Riverwalk gallery",
    source: "https://jaime-chemaly-3fla.squarespace.com/",
  },
  "Charles River Development": {
    src: "https://images1.loopnet.com/i2/bylMe7z4TPY4RehmG6alJCd3JJ59D1ekFgJ1Wy-PnXQ/110/700-District-Ave-Burlington-MA-Primary-Photo-1-Large.jpg",
    alt: "Charles River office building at 700 District Avenue in Burlington",
    credit: "700 District Avenue · LoopNet",
    source: "https://www.loopnet.com/Listing/700-District-Ave-Burlington-MA/5727870/",
  },
};
