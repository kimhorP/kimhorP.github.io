import { cn } from "@/lib/utils"
import type { ProjectStatus } from "@/lib/projects"

export function StatusPill({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-background/90 px-2 py-0.5 text-xs font-medium leading-4 text-foreground shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      {status}
    </span>
  )
}

export function TechTags({
  tags,
  max = 3,
  className,
}: {
  tags: string[]
  max?: number
  className?: string
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.slice(0, max).map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border/80 bg-muted/50 px-2 py-0.5 font-mono text-xs leading-4 text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
