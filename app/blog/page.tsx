import type { Metadata } from "next"
import Link from "next/link"
import { posts, formatPostDate } from "@/lib/posts"
import { SITE_URL, SITE_NAME } from "@/lib/site"

const description = "Notes on data science, machine learning, and building tools for Khmer."
const title = "Blog | Phoeurn Kimhor"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/" },
  openGraph: {
    title,
    description,
    url: "/blog/",
    type: "website",
    siteName: SITE_NAME,
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Phoeurn Kimhor, Data Scientist and AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-cover.png"],
  },
}

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog/#blog`,
  name: "Phoeurn Kimhor Blog",
  description,
  url: `${SITE_URL}/blog/`,
  author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Phoeurn Kimhor" },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${SITE_URL}/blog/${post.slug}/`,
    datePublished: post.date,
  })),
}

export default function BlogPage() {
  return (
    <section className="container-page pb-20 pt-10 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Notes on data science, machine learning, and building tools for Khmer.
      </p>

      {posts.length === 0 ? (
        <p className="mt-10 border-t border-border pt-6 text-muted-foreground">No posts yet.</p>
      ) : (
        <ul className="mt-10 border-t border-border">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border py-5">
              <p className="font-mono text-sm text-muted-foreground">{formatPostDate(post.date)}</p>
              <h2 className="mt-1 text-lg font-semibold">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="inline-flex min-h-6 items-center underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-1 text-muted-foreground">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
