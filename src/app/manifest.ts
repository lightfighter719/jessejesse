import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer",
    short_name: "Jesse Roper",
    description:
      "Personal hub, projects, CompTIA Tech+ credential, and interactive edge micro-lab of Jesse Roper (@Lightfighter719 / JRS Developments).",
    start_url: "/",
    display: "standalone",
    background_color: "#090b0f",
    theme_color: "#090b0f",
    icons: [
      {
        src: "/icon192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
