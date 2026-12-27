import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: site.name, start_url: "/", display: "browser", background_color: "#f5f3ef", theme_color: "#1d211f", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
