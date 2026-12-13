import type { NextConfig } from "next";
import { primaryResume, primaryResumeFilename } from "./src/data/resumes";

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    return [{
      source: primaryResume.href,
      headers: [{
        key: "Content-Disposition",
        value: `inline; filename="${primaryResumeFilename}"`,
      }],
    }];
  },
};

export default nextConfig;
