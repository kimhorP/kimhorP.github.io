"use client"

import { useEffect, useId, useRef } from "react"
import { ExternalLink, Github, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { StatusPill, TechTags } from "@/components/project-ui"
import type { Project } from "@/lib/projects"

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const isOpen = project !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!dialog.open) dialog.showModal()
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }
    if (dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[min(94vw,44rem)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="relative flex max-h-[88dvh] flex-col overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-2xl">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute right-3 top-3 z-20 rounded-full border border-border bg-background/90 p-2 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>

          {project.image && (
            <div className="relative aspect-[16/8] shrink-0 overflow-hidden border-b border-border bg-muted sm:aspect-[16/6]">
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                className={cn(
                  "h-full w-full",
                  project.imageFit === "contain" ? "object-contain p-4 sm:p-6" : "object-cover object-top",
                )}
              />
            </div>
          )}

          <div className="overflow-y-auto overscroll-contain p-5 sm:p-6">
            <StatusPill status={project.status} />
            <h2 id={titleId} className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
              {project.title}
            </h2>
            <p className="mt-3 text-muted-foreground">{project.overview}</p>

            <h3 className="mt-6 text-sm font-semibold">Data &amp; architecture flow</h3>
            <ol className="mt-3 space-y-2.5">
              {project.flow.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-muted font-mono text-xs text-muted-foreground"
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="mt-6 text-sm font-semibold">Tech stack</h3>
            <TechTags tags={project.stack} max={project.stack.length} className="mt-2.5" />

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
              {project.liveLink && (
                <Button asChild size="sm">
                  <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {project.liveLabel ?? "Live Demo"}
                  </Link>
                </Button>
              )}
              <Button asChild size="sm" variant="outline">
                <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" />
                  GitHub Code
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
