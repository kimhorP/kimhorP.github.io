import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { posts, getPost, formatPostDate } from "@/lib/posts"
import CodeBlock from "@/components/code-block"

export const dynamicParams = false

function renderInlineCode(text: string) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} | Phoeurn Kimhor`,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: `${post.title} | Phoeurn Kimhor`,
      description: post.summary,
      url: `/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Phoeurn Kimhor`,
      description: post.summary,
    },
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="container-page max-w-3xl pb-20 pt-10 sm:pt-14">
      <p className="font-mono text-sm text-muted-foreground">{formatPostDate(post.date)}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{post.summary}</p>

      <div className="mt-8 space-y-4 border-t border-border pt-8 text-base leading-relaxed">
        {post.blocks.map((block, index) =>
          block.type === "code" ? (
            <CodeBlock key={index} code={block.code} language={block.language} />
          ) : (
            <p key={index}>{renderInlineCode(block.text)}</p>
          ),
        )}
      </div>

      <p className="mt-10">
        <Link href="/blog/" className="text-link">
          All posts
        </Link>
      </p>
    </article>
  )
}
