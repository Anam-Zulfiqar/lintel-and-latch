import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: site.name, start_url: "/", display: "browser", background_color: "#eef0ea", theme_color: "#12342b", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
