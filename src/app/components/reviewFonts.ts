import { Instrument_Sans, Inter, DM_Sans, IBM_Plex_Sans, Geist, Space_Grotesk, Instrument_Serif } from "next/font/google";

const instrument = Instrument_Sans({ preload: false, display: "swap" });
const inter = Inter({ preload: false, display: "swap" });
const manrope = { style: { fontFamily: "var(--font-manrope)" } };
const dm = DM_Sans({ preload: false, display: "swap" });
const plex = IBM_Plex_Sans({ preload: false, display: "swap" });
const geist = Geist({ preload: false, display: "swap" });
const space = Space_Grotesk({ preload: false, display: "swap" });
const serif = Instrument_Serif({ weight: "400", preload: false, display: "swap" });

export const typography = [
  { id: "00", name: "Original (Inter)", heading: inter, body: inter,
    weight: 650, tracking: "-0.065em", scale: 1, leading: 1, bodyWeight: 400, bodyLeading: 1.5 },
  { id: "01", name: "Contemporary Editorial", heading: instrument, body: instrument,
    weight: 620, tracking: "-0.048em", scale: 1.02, leading: 1.04, bodyWeight: 430, bodyLeading: 1.54 },
  { id: "02", name: "Refined Modern", heading: manrope, body: manrope,
    weight: 680, tracking: "-0.055em", scale: 0.98, leading: 1.08, bodyWeight: 450, bodyLeading: 1.56 },
  { id: "03", name: "Approachable Minimalism", heading: dm, body: dm,
    weight: 600, tracking: "-0.052em", scale: 1, leading: 1.06, bodyWeight: 420, bodyLeading: 1.52 },
  { id: "04", name: "Technical Professional", heading: plex, body: plex,
    weight: 600, tracking: "-0.035em", scale: 0.99, leading: 1.07, bodyWeight: 400, bodyLeading: 1.55 },
  { id: "05", name: "Precision Minimalism", heading: geist, body: geist,
    weight: 610, tracking: "-0.055em", scale: 0.98, leading: 1.04, bodyWeight: 410, bodyLeading: 1.5 },
  { id: "06", name: "Modern Engineering", heading: space, body: dm,
    weight: 600, tracking: "-0.05em", scale: 0.98, leading: 1.06, bodyWeight: 420, bodyLeading: 1.52 },
  { id: "07", name: "Classic Editorial", heading: serif, body: instrument,
    weight: 400, tracking: "-0.025em", scale: 1.13, leading: 1.03, bodyWeight: 430, bodyLeading: 1.54 },
  { id: "08", name: "Sophisticated Editorial", heading: serif, body: manrope,
    weight: 400, tracking: "-0.02em", scale: 1.12, leading: 1.04, bodyWeight: 450, bodyLeading: 1.56 },
];
