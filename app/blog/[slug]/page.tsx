import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { posts, getPost, formatPostDate } from "@/lib/posts"
import { SITE_URL, SITE_NAME } from "@/lib/site"
import CodeBlock from "@/components/code-block"

export const dynamicParams = false

const defaultImage = {
  url: "/og-cover.png",
  width: 1200,
  height: 630,
  alt: "Phoeurn Kimhor, Data Scientist and AI Engineer",
}

function postImage(post: { title: string; image?: string; imageAlt?: string }) {
  if (!post.image) return defaultImage
  return {
    url: post.image,
    width: 800,
    height: 400,
    alt: post.imageAlt ?? post.title,
  }
}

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
  const title = `${post.title} | Phoeurn Kimhor`
  const image = postImage(post)
  return {
    title,
    description: post.summary,
    keywords: post.tags,
    authors: [{ name: "Phoeurn Kimhor", url: SITE_URL }],
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title,
      description: post.summary,
      url: `/blog/${post.slug}/`,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.date,
      authors: [SITE_URL],
      tags: post.tags,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.summary,
      images: [image],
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

  const postUrl = `${SITE_URL}/blog/${post.slug}/`
  const image = postImage(post)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        dateModified: post.date,
        url: postUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Phoeurn Kimhor", url: `${SITE_URL}/` },
        publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Phoeurn Kimhor", url: `${SITE_URL}/` },
        image: `${SITE_URL}${image.url}`,
        keywords: post.tags?.join(", "),
        inLanguage: "en",
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog/#blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  }

  return (
    <article className="container-page max-w-3xl pb-20 pt-10 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
