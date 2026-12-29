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
  },
  {
    title: "ABA Telegram ETL",
    description: "Telegram-to-PostgreSQL ETL for ABA KHQR payment notifications.",
    tags: ["Python", "ETL", "PostgreSQL", "Telegram"],
    category: "Data Engineering",
    codeLink: "https://github.com/kimhorP/aba-telegram-etl",
    liveLink: null,
  },
  {
    title: "Khmer Text Summarization",
    description: "Transformer-based automatic summarization of Khmer text.",
    tags: ["Python", "PyTorch", "NLP", "Transformers"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-text-summarization",
    liveLink: null,
  },
  {
    title: "Khmer Text Style Transfer",
    description: "LSTM seq2seq model turning everyday Khmer into formal Royal style.",
    tags: ["Python", "LSTM", "Seq2Seq", "NLP"],
    category: "AI / ML",
    codeLink: "https://github.com/kimhorP/khmer-text-style-transfer",
    liveLink: null,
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
  },
]

const labProjects: Project[] = [
  {
    title: "Khmer Sub",
    description: "Python CLI that extracts audio and builds word-by-word Khmer subtitles for video editors.",
    tags: ["Python", "Gemini", "Subtitles"],
    category: "AI / ML",
    codeLink: "https://github.com/morodoklab/khmersub",
    liveLink: null,
  },
  {
    title: "Telegram Group Spinner",
    description: "Telegram bot that splits a class into random, even project groups with one command.",
    tags: ["Python", "Telegram Bot"],
    category: "Bots & Automation",
    codeLink: "https://github.com/morodoklab/telegram-group-spinner",
    liveLink: null,
    image: withBase("/projects/telegram-group-spinner.svg"),
    imageAlt: "Telegram Group Spinner logo",
    imageFit: "contain",
  },
  {
    title: "Brain Dump",
    description: "Zepp OS voice-notes app for Amazfit watches: record, transcribe, and sync notes to the phone.",
    tags: ["TypeScript", "Zepp OS", "ASR"],
    category: "Bots & Automation",
    codeLink: "https://github.com/morodoklab/brain-dump",
    liveLink: null,
    image: withBase("/projects/brain-dump.png"),
    imageAlt: "Brain Dump recording screen on an Amazfit watch",
  },
  {
    title: "Khmer Lunar Calendar",
    description: "Khmer lunar calendar for Amazfit watches on Zepp OS, with pre-rendered Khmer text.",
    tags: ["Zepp OS", "Khmer"],
    category: "Full Stack",
    codeLink: "https://github.com/morodoklab/zepp-khmer-lunar-calendar",
    liveLink: null,
    image: withBase("/projects/zepp-khmer-lunar-calendar.jpg"),
    imageAlt: "Khmer Lunar Calendar watch app mockup",
  },
  {
    title: "Khmer Zepp Watchface",
    description: "Khmer-inspired watch face for Amazfit watches built around an Angkor-style motif.",
    tags: ["Zepp OS", "Design"],
    category: "Full Stack",
    codeLink: "https://github.com/morodoklab/khmer-zepp-watchface",
    liveLink: null,
    image: withBase("/projects/khmer-zepp-watchface.jpg"),
    imageAlt: "Khmer Zepp watchface with Angkor-style motif",
  },
]

const gallery: LightboxImage[] = [...projects, ...labProjects]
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

        <ul className="mt-7 border-t border-border">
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

        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-center gap-3">
              <img
                src={withBase("/projects/morodoklab.png")}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-md"
                aria-hidden="true"
              />
              <h3 className="text-xl font-semibold">Morodok Lab</h3>
            </div>
            <Link
              href="https://github.com/morodoklab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm"
            >
              github.com/morodoklab
            </Link>
          </div>
          <p className="mt-2 max-w-xl text-muted-foreground">
            I founded Morodok Lab, a Khmer studio building tools for public use. Selected projects:
          </p>

          <ul className="mt-5 border-t border-border">
            {labProjects.map((project) => (
              <li key={project.title} className="border-b border-border py-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  <ProjectThumb project={project} onOpen={openMedia} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold">
                      <Link
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-6 items-center underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <p className="mt-0.5 text-muted-foreground">{project.description}</p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">{project.tags.join(", ")}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox images={gallery} index={activeImage} onClose={() => setActiveImage(null)} onIndexChange={setActiveImage} />
    </section>
  )
}
