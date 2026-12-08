import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Regocijarnos en la dádiva de Jesucristo",
    short_name: "Regocijarnos",
    lang: "es",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6f2",
    theme_color: "#2f6b4f",
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png" },
      { src: "/icons/512", sizes: "512x512", type: "image/png" },
    ],
  };
}
