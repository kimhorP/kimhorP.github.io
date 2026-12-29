"use client"

import { useState } from "react"
import { withBase } from "@/lib/utils"
import Lightbox, { type LightboxImage } from "@/components/lightbox"

const recognition = [
  {
    title: "Languages",
    description: "Khmer (native), English (professional), French (DELF B1)",
    images: [{ src: withBase("/certificates/languages-delf.jpg"), alt: "DELF B1 French certificate" }],
  },
  {
    title: "Award",
    description: "Top 8 Finalist, Techno Innovation Cambodia Challenge 2024",
    images: [{ src: withBase("/certificates/award-technovation.jpg"), alt: "Technovation Cambodia Challenge 2024 award ceremony" }],
  },
  {
    title: "Volunteering",
    description: "Tech for Kids Academy, technical support and media setup",
    images: [
      {
        src: withBase("/certificates/volunteering-appreciation.jpg"),
        alt: "Certificate of appreciation for volunteering at Technovation Cambodia",
      },
    ],
  },
  {
    title: "Hackathon",
    description: "NASA Space Apps Challenge Phnom Penh, first local edition",
    images: [
      { src: withBase("/certificates/hackathon-team.jpg"), alt: "NASA Space Apps Challenge team photo" },
      { src: withBase("/certificates/hackathon-nasa.jpg"), alt: "NASA Space Apps Challenge certificate" },
    ],
  },
]

const gallery: LightboxImage[] = recognition.flatMap((item) =>
  item.images.map((image) => ({ src: image.src, alt: image.alt, title: item.title })),
)

export default function About() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const openImage = (src: string) => {
    const index = gallery.findIndex((image) => image.src === src)
    if (index >= 0) setActiveIndex(index)
  }

  return (
    <section id="about" className="section">
      <div className="container-page grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">About</h2>
          <p className="mt-5 text-lg">
            Data scientist and AI engineer working on machine learning, statistical modeling, and reporting for banking and research.
          </p>
          <p className="mt-4 text-muted-foreground">
            Most of my work is academic and personal: ETL pipelines, dashboards, neural networks, and forecasting. I care about
            reproducible analysis and clear results.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-sm text-muted-foreground">Recognition</h3>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {recognition.map((item) => (
              <li key={item.title} className="flex items-start gap-4 py-4">
                <div
                  className={
                    item.images.length > 1
                      ? "grid w-24 shrink-0 grid-cols-2 gap-1"
                      : "w-24 shrink-0"
                  }
                >
                  {item.images.map((image) => (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => openImage(image.src)}
                      aria-label={`View ${image.alt} larger`}
                      className="block w-full cursor-zoom-in overflow-hidden rounded border border-border transition-colors hover:border-primary focus-visible:border-primary"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={96}
                        height={64}
                        className="h-16 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox images={gallery} index={activeIndex} onClose={() => setActiveIndex(null)} onIndexChange={setActiveIndex} />
    </section>
  )
}
