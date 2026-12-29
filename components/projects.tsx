"use client"

import { useState } from "react"
import { cn, withBase } from "@/lib/utils"
import Link from "next/link"
import Lightbox, { type LightboxImage } from "@/components/lightbox"

const categories = ["All", "AI / ML", "Data Engineering", "Bots & Automation", "Full Stack"] as const

type Project = {
  title: string
  description: string
  tags: string[]
  category: string
  codeLink: string
  liveLink: string | null
  image?: string
  imageAlt?: string
  imageFit?: "cover" | "contain"
}

const projects: Project[] = [
  {
    title: "BurnScan",
    description:
      "Cambodia fire activity explorer with MODIS and VIIRS hotspot maps, activity dashboards, calendars, and CSV exports.",
    tags: ["React", "Leaflet", "Data Visualization"],
    category: "Full Stack",
    codeLink: "https://github.com/BurnScan/BurnScan",
    liveLink: "https://burnscan.vercel.app/",
    image: withBase("/projects/burnscan.png"),
    imageAlt: "BurnScan logo",
    imageFit: "contain",
  },
  {
    title: "Lek AI",
    description: "Khmer handwritten digit recognition app deployed on Cloudflare Workers.",
    tags: ["TypeScript", "Machine Learning", "Khmer OCR", "Full Stack"],
    category: "Full Stack",
    codeLink: "https://github.com/kimhorP/lek-ai",
    liveLink: "https://lek-ai.phoeurnkimhor.workers.dev/",
    image: withBase("/projects/lek-ai.png"),
    imageAlt: "Lek AI digit drawing app interface",
  },
  {
    title: "BusWatch",
    description: "Telegram bot that monitors bus ticket availability and alerts before departures sell out.",
    tags: ["Python", "Telegram Bot", "Automation", "Scraping"],
    category: "Bots & Automation",
    codeLink: "https://github.com/kimhorP/buswatch",
    liveLink: "https://t.me/buswatch_bot",
    image: withBase("/projects/buswatch.png"),
    imageAlt: "BusWatch logo",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Generation",
    description: "AI-powered Khmer text generation web app with LLM-backed API.",
    tags: ["TypeScript", "LLM", "NLP", "Full Stack"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-textgen-web",
    liveLink: null,
    image: withBase("/projects/khmer-text-generation.jpg"),
    imageAlt: "Khmer Text Generation GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Khmer PII",
    description: "Redact and pseudonymize Khmer and mixed-script PII before text goes to an LLM or agent.",
    tags: ["Python", "Privacy", "Khmer", "NLP"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-pii",
    liveLink: "https://pypi.org/project/khmer-pii/",
    image: withBase("/projects/khmer-pii.jpg"),
    imageAlt: "Khmer PII GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Summarization",
    description: "Transformer-based automatic summarization of Khmer text.",
    tags: ["Python", "PyTorch", "NLP", "Transformers"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-text-summarization",
    liveLink: null,
    image: withBase("/projects/khmer-text-summarization.jpg"),
    imageAlt: "Khmer Text Summarization GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Style Transfer",
    description: "LSTM seq2seq model turning everyday Khmer into formal Royal style.",
    tags: ["Python", "LSTM", "Seq2Seq", "NLP"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-text-style-transfer",
    liveLink: null,
    image: withBase("/projects/khmer-text-style-transfer.jpg"),
    imageAlt: "Khmer Text Style Transfer GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "ETL Superstore",
    description: "PostgreSQL + Pentaho ETL with Power BI sales dashboards.",
    tags: ["Pentaho", "Power BI", "ETL", "PostgreSQL"],
    category: "Data Engineering",
    codeLink: "https://github.com/kimhorP/etl-superstore",
    liveLink: null,
    image: withBase("/projects/etl-superstore.jpg"),
    imageAlt: "Power BI dashboard for Superstore sales",
  },
  {
    title: "Cambodia Inflation Forecasting",
    description: "ARMA/ARIMA time series forecasting of Cambodia's inflation rate.",
    tags: ["Python", "ARIMA", "Time Series", "Statistics"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/cambodia-inflation-rate-forecasting",
    liveLink: null,
    image: withBase("/projects/cambodia-inflation-rate-forecasting.jpg"),
    imageAlt: "Cambodia Inflation Forecasting GitHub repository card",
    imageFit: "contain",
  },
]

const gallery: LightboxImage[] = projects
  .filter((project) => project.image)
  .map((project) => ({
    src: project.image as string,
    alt: project.imageAlt ?? `${project.title} preview`,
    title: project.title,
  }))

function ProjectThumb({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (src: string) => void
}) {
  if (!project.image) return null
  return (
    <button
      type="button"
      onClick={() => onOpen(project.image as string)}
      aria-label={`View ${project.title} image larger`}
      className="block w-28 shrink-0 cursor-zoom-in overflow-hidden rounded-md border border-border bg-muted transition-colors hover:border-primary focus-visible:border-primary sm:w-36"
    >
      <img
        src={project.image}
        alt={project.imageAlt ?? `${project.title} preview`}
        width={288}
        height={180}
        loading="lazy"
        className={cn(
          "aspect-[16/10] w-full",
          project.imageFit === "contain" ? "object-contain p-2" : "object-cover object-top",
        )}
      />
    </button>
  )
}

export default function Projects() {
  const [active, setActive] = useState<string>("All")
  const [activeImage, setActiveImage] = useState<number | null>(null)

  const visible = projects.filter((p) => active === "All" || p.category === active)

  const openMedia = (src: string) => {
    const index = gallery.findIndex((image) => image.src === src)
    if (index >= 0) setActiveImage(index)
  }

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Selected work in machine learning, data engineering, and automation.
        </p>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-7 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = active === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category)}
                className={cn(
                  "h-9 rounded-md border px-3 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground",
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        <ul key={active} className="list-in mt-7 border-t border-border">
          {visible.map((project) => (
            <li key={project.title} className="border-b border-border py-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <ProjectThumb project={project} onOpen={openMedia} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-1 text-muted-foreground">{project.description}</p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{project.tags.join(", ")}</p>
                </div>
                <div className="flex gap-5 sm:flex-col sm:items-end sm:gap-1.5 sm:pt-1">
                  <Link
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="text-link"
                  >
                    Code
                  </Link>
                  {project.liveLink && (
                    <Link
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="text-link"
                    >
                      Live
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

      </div>

      <Lightbox images={gallery} index={activeImage} onClose={() => setActiveImage(null)} onIndexChange={setActiveImage} />
    </section>
  )
}
