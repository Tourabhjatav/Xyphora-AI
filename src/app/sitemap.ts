import { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"

const LAST_MODIFIED = new Date("2026-11-28T00:00:00.000Z")

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${siteUrl}/opengraph-image`,
        `${siteUrl}/logo.png`,
      ],
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]
}
