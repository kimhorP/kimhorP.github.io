import Link from "next/link"
import { withBase } from "@/lib/utils"

export default function Founded() {
  return (
    <section id="founded" className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Founded</h2>

        <div className="mt-6 flex items-start gap-5">
          <img
            src={withBase("/morodoklab.png")}
            alt="Morodok Lab logo"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-lg"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-lg font-semibold">Morodok Lab</h3>
              <Link
                href="https://morodoklab.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
              >
                morodoklab.github.io
              </Link>
            </div>
            <p className="mt-2 max-w-xl text-muted-foreground">
              A Khmer open-source studio building tools for public use.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
