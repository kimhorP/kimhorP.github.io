"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export type LightboxImage = {
  src: string
  alt: string
  title: string
}

type LightboxProps = {
  images: LightboxImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
}

export default function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [naturalWidth, setNaturalWidth] = useState(0)
  const isOpen = index !== null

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

  const step = (delta: number) => {
    if (index === null) return
    onIndexChange((index + delta + images.length) % images.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      step(1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      step(-1)
    }
  }

  const activeImage = index !== null ? images[index] : null
  // Small logos and thumbnails get enlarged to a readable size; large images keep their own size and are capped by the viewport.
  const displayWidth =
    naturalWidth > 0 && naturalWidth < 400
      ? Math.min(naturalWidth * 4, 640)
      : undefined

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/90"
    >
      {activeImage && index !== null && (
        <div className="relative flex max-h-[100dvh] flex-col items-center gap-3 p-4 sm:p-8">
          <img
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            onLoad={(event) => setNaturalWidth(event.currentTarget.naturalWidth)}
            style={{ width: displayWidth }}
            className="h-auto max-h-[82vh] max-w-[92vw] rounded-md bg-white object-contain shadow-2xl"
          />
          <div className="flex w-full max-w-[92vw] items-center justify-between gap-6 text-white">
            <h2 id={titleId} className="text-base font-medium">
              {activeImage.title}
            </h2>
            <p className="font-mono text-sm text-white/75" aria-live="polite">
              {index + 1} / {images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="fixed right-4 top-4 rounded-full bg-black/60 p-2.5 text-white transition-colors hover:bg-black/90"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="fixed left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition-colors hover:bg-black/90 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="fixed right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition-colors hover:bg-black/90 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}
