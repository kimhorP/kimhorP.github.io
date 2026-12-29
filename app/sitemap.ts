import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { posts } from "@/lib/posts"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  // Use the newest post date so lastModified only moves when content changes,
  // instead of on every build.
  const latestPost = posts.reduce((latest, post) => (post.date > latest ? post.date : latest), "")
  const lastModified = latestPost ? new Date(`${latestPost}T00:00:00Z`) : undefined

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
