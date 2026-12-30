"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react"

const EMAIL = "phoeurnkimhor@gmail.com"

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable; the mailto button still works.
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Get in touch</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Open to full-time roles, research collaborations, and data work. Telegram is the fastest way to reach me.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="h-11 px-5 text-base">
            <a href="https://t.me/kimhorP" target="_blank" rel="noopener noreferrer">
              <Send className="mr-1 h-4 w-4" /> Telegram
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-11 px-5 text-base" asChild>
            <a href={`mailto:${EMAIL}`}>
              <Mail className="mr-1 h-4 w-4" /> Email me
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-11 px-5 text-base"
            onClick={copyEmail}
            aria-label={copied ? "Email address copied" : `Copy email address ${EMAIL}`}
          >
            {copied ? <Check className="mr-1 h-4 w-4" /> : <Copy className="mr-1 h-4 w-4" />}
            {copied ? "Copied" : "Copy email"}
          </Button>
          <Button variant="outline" size="lg" className="h-11 px-5 text-base" asChild>
            <a href="https://github.com/kimhorP" target="_blank" rel="noopener noreferrer">
              <Github className="mr-1 h-4 w-4" /> GitHub
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-11 px-5 text-base" asChild>
            <a href="https://www.linkedin.com/in/kimhor-phoeurn" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-1 h-4 w-4" /> LinkedIn
            </a>
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard" : ""}
        </p>
      </div>
    </section>
  )
}
