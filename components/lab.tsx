"use client"

import { useState } from "react"
import { cn, withBase } from "@/lib/utils"
import Link from "next/link"
import Lightbox, { type LightboxImage } from "@/components/lightbox"
import { StatusPill, TechTags } from "@/components/project-ui"
import { labProjects } from "@/lib/projects"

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
        <div className="rounded-xl border border-border bg-muted/30 p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <div className="flex items-start gap-3">
              <img
                src={withBase("/projects/morodoklab.png")}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-md"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Morodok Lab</h2>
                <p className="mt-1.5 inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs leading-none text-muted-foreground">
                  Founder • Open-Source Khmer Studio
                </p>
              </div>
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
            What I founded: a Khmer studio building tools for public use.
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {labProjects.map((project) => (
              <li
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-[border-color,box-shadow] duration-150 hover:border-primary/60 hover:shadow-md focus-within:border-primary/60"
              >
                {project.image && (
                  <button
                    type="button"
                    onClick={() => openMedia(project.image as string)}
                    aria-label={`View ${project.title} image larger`}
                    className="relative aspect-video w-full cursor-zoom-in overflow-hidden border-b border-border bg-muted"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} preview`}
                      width={480}
                      height={270}
                      loading="lazy"
                      className={cn(
                        "h-full w-full",
                        project.imageFit === "contain" ? "object-contain p-2 sm:p-3" : "object-cover object-top",
                      )}
                    />
                    <StatusPill status={project.status} className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2" />
                  </button>
                )}
                <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                  <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                    <Link
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-6 items-center underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground sm:line-clamp-none">
                    {project.description}
                  </p>
                  {project.collaborator && (
                    <p className="mt-1.5 text-sm text-muted-foreground">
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
                  {project.liveLink && (
                    <Link
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link mt-2 text-sm"
                      aria-label={`${project.title} ${project.liveLabel ?? "live link"}`}
                    >
                      {project.liveLabel ?? "Live"}
                    </Link>
                  )}
                  <TechTags tags={project.tags} max={3} className="mt-auto hidden pt-3 sm:flex" />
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
