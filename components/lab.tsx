"use client"

import { useState } from "react"
import { cn, withBase } from "@/lib/utils"
import Link from "next/link"
import Lightbox, { type LightboxImage } from "@/components/lightbox"

type LabProject = {
  title: string
  description: string
  tags: string[]
  codeLink: string
  collaborator?: { name: string; url: string }
  image?: string
  imageAlt?: string
  imageFit?: "cover" | "contain"
}

const labProjects: LabProject[] = [
  {
    title: "Khmer Sub",
    description: "Python CLI that extracts audio and builds word-by-word Khmer subtitles for video editors.",
    tags: ["Python", "Gemini", "Subtitles"],
    codeLink: "https://github.com/morodoklab/khmersub",
    image: withBase("/projects/khmer-sub.jpg"),
    imageAlt: "Khmer Sub GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "ABA Telegram ETL",
    description: "Extract ABA KHQR payment notifications from Telegram, parse SMS into structured data, and load into PostgreSQL.",
    tags: ["Python", "ETL", "PostgreSQL", "Telegram"],
    codeLink: "https://github.com/morodoklab/aba-telegram-etl",
    image: withBase("/projects/aba-telegram-etl.jpg"),
    imageAlt: "ABA Telegram ETL GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Telegram Group Spinner",
    description: "Telegram bot that splits a class into random, even project groups with one command.",
    tags: ["Python", "Telegram Bot"],
    codeLink: "https://github.com/morodoklab/telegram-group-spinner",
    collaborator: { name: "Rajame PHOEUN", url: "https://github.com/jame-xplore" },
    image: withBase("/projects/telegram-group-spinner.svg"),
    imageAlt: "Telegram Group Spinner logo",
    imageFit: "contain",
  },
  {
    title: "Brain Dump",
    description: "Zepp OS voice-notes app for Amazfit watches: record, transcribe, and sync notes to the phone.",
    tags: ["TypeScript", "Zepp OS", "ASR"],
    codeLink: "https://github.com/morodoklab/brain-dump",
    image: withBase("/projects/brain-dump.png"),
    imageAlt: "Brain Dump recording screen on an Amazfit watch",
  },
  {
    title: "Khmer Lunar Calendar",
    description: "Khmer lunar calendar for Amazfit watches on Zepp OS, with pre-rendered Khmer text.",
    tags: ["Zepp OS", "Khmer"],
    codeLink: "https://github.com/morodoklab/zepp-khmer-lunar-calendar",
    image: withBase("/projects/zepp-khmer-lunar-calendar.jpg"),
    imageAlt: "Khmer Lunar Calendar watch app mockup",
  },
  {
    title: "Khmer Zepp Watchface",
    description: "Khmer-inspired watch face for Amazfit watches built around a Khmer village scene.",
    tags: ["Zepp OS", "Design"],
    codeLink: "https://github.com/morodoklab/khmer-zepp-watchface",
    image: withBase("/projects/khmer-zepp-watchface.jpg"),
    imageAlt: "Khmer Zepp watchface with a stilted-house village illustration",
  },
]

const gallery: LightboxImage[] = labProjects
  .filter((project) => project.image)
  .map((project) => ({
    src: project.image as string,
    alt: project.imageAlt ?? `${project.title} preview`,
    title: project.title,
  }))

export default function Lab() {
  const [activeImage, setActiveImage] = useState<number | null>(null)

  const openMedia = (src: string) => {
    const index = gallery.findIndex((image) => image.src === src)
    if (index >= 0) setActiveImage(index)
  }

  return (
    <section id="lab" className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex items-center gap-3">
            <img
              src={withBase("/projects/morodoklab.png")}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-md"
              aria-hidden="true"
            />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Morodok Lab</h2>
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
        <p className="mt-4 max-w-xl text-muted-foreground">
          What I founded: a Khmer studio building tools for public use. Selected public projects:
        </p>

        <ul className="list-in mt-7 border-t border-border">
          {labProjects.map((project) => (
            <li key={project.title} className="border-b border-border py-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                {project.image && (
                  <button
                    type="button"
                    onClick={() => openMedia(project.image as string)}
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
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">
                    <Link
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-6 items-center underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-muted-foreground">{project.description}</p>
                  {project.collaborator && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Built with{" "}
                      <Link
                        href={project.collaborator.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-6 items-center text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {project.collaborator.name}
                      </Link>
                    </p>
                  )}
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{project.tags.join(", ")}</p>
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
