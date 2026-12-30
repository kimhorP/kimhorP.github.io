"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { StatusPill, TechTags } from "@/components/project-ui"
import ProjectModal from "@/components/project-modal"
import { projectFilters, projects, type Project, type ProjectFilter } from "@/lib/projects"

const PROJECT_PREVIEW = 6

const cardClass =
  "group relative overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] duration-150 hover:border-primary/60 hover:shadow-md focus-within:border-primary/60"

function imageFitClass(fit?: "cover" | "contain") {
  return fit === "contain" ? "object-contain p-3" : "object-cover object-top"
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article className={cn(cardClass, "flex flex-col")}>
      <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-border bg-muted">
        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            width={480}
            height={270}
            loading="lazy"
            className={cn("h-full w-full", imageFitClass(project.imageFit))}
          />
        )}
        <StatusPill status={project.status} className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-3.5">
        <h3 className="text-sm font-semibold leading-snug tracking-tight sm:text-base">{project.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        <TechTags tags={project.tags} max={3} className="mt-auto pt-3" />
      </div>

      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open quick view for ${project.title}`}
        aria-haspopup="dialog"
        className="absolute inset-0 z-[1] cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      />
    </article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All")
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get("category")
    if (
      category &&
      (projectFilters as readonly string[]).includes(category) &&
      projects.some((project) => project.category === category)
    ) {
      setActiveFilter(category as ProjectFilter)
    }
  }, [])

  const selectFilter = (filter: ProjectFilter) => {
    setActiveFilter(filter)
    setExpanded(false)
    const url = new URL(window.location.href)
    if (filter === "All") {
      url.searchParams.delete("category")
    } else {
      url.searchParams.set("category", filter)
    }
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`)
  }

  const visible = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  )
  const displayed = expanded ? visible : visible.slice(0, PROJECT_PREVIEW)
  const remaining = visible.length - PROJECT_PREVIEW
  const availableFilters = projectFilters.filter(
    (filter) => filter === "All" || projects.some((project) => project.category === filter),
  )

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h2>
          <Link
            href="https://github.com/kimhorP?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-sm"
          >
            See more on GitHub
          </Link>
        </div>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Selected work in Khmer NLP, machine learning, and data.
        </p>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-6 flex flex-wrap gap-2"
        >
          {availableFilters.map((filter) => {
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((project) => project.category === filter).length
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectFilter(filter)}
                className={cn(
                  "h-10 rounded-md border px-3.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground",
                )}
              >
                {filter}{" "}
                <span
                  className={cn(
                    "font-mono text-xs",
                    isActive ? "text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  ({count})
                </span>
              </button>
            )
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {displayed.length} of {visible.length}{" "}
          {visible.length === 1 ? "project" : "projects"}
          {activeFilter === "All" ? "" : ` in ${activeFilter}`}
        </p>

        {visible.length === 0 && (
          <p className="mt-8 border-t border-border pt-6 text-muted-foreground">
            No projects in this category yet.
          </p>
        )}

        {visible.length > 0 && (
          <div className="list-in mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {displayed.map((project) => (
              <ProjectCard key={project.title} project={project} onOpen={setActiveProject} />
            ))}
          </div>
        )}

        {remaining > 0 && (
          <div className="mt-5 flex sm:justify-start">
            <Button
              type="button"
              variant="outline"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="w-full sm:w-auto"
            >
              {expanded ? "Show fewer projects" : `See more projects (${remaining})`}
            </Button>
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
