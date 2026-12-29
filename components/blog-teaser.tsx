import Link from "next/link"
import { posts, formatPostDate } from "@/lib/posts"

export default function BlogTeaser() {
  const latest = posts.slice(0, 3)

  return (
    <section id="writing" className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Blog</h2>
          <Link href="/blog/" className="text-link text-sm">
            All posts
          </Link>
        </div>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Notes on data science, machine learning, and building tools for Khmer.
        </p>

        {latest.length === 0 ? (
          <p className="mt-6 border-t border-border pt-6 text-muted-foreground">No posts yet.</p>
        ) : (
          <ul className="mt-6 border-t border-border">
            {latest.map((post) => (
              <li key={post.slug} className="border-b border-border py-5">
                <p className="font-mono text-sm text-muted-foreground">{formatPostDate(post.date)}</p>
                <h3 className="mt-1 text-lg font-semibold">
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex min-h-6 items-center underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-1 text-muted-foreground">{post.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
