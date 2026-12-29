import type { Metadata } from "next"
import Link from "next/link"
import { posts, formatPostDate } from "@/lib/posts"

const description = "Notes on data science, machine learning, and building tools for Khmer."

export const metadata: Metadata = {
  title: "Blog | Phoeurn Kimhor",
  description,
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: "Blog | Phoeurn Kimhor",
    description,
    url: "/blog/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Phoeurn Kimhor",
    description,
  },
}

export default function BlogPage() {
  return (
    <section className="container-page pb-20 pt-10 sm:pt-14">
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
