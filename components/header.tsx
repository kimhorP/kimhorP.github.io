"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { usePathname } from "next/navigation"
import { ModeToggle } from "./mode-toggle"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const navItems = [
  { name: "Home", key: "home", href: "/#home" },
  { name: "About", key: "about", href: "/#about" },
  { name: "Experience", key: "experience", href: "/#experience" },
  { name: "Projects", key: "projects", href: "/#projects" },
  { name: "Education", key: "education", href: "/#education" },
  { name: "Blog", key: "blog", href: "/blog" },
  { name: "Contact Me", key: "contact", href: "/#contact" },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const progressRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"

  const determineActiveSection = useCallback(() => {
    const sections = ["home", "about", "experience", "skills", "projects", "founded", "education", "writing", "contact"]

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i])
      if (!section) continue
      const rect = section.getBoundingClientRect()
      if (rect.top <= 160 && rect.bottom >= 160) {
        if (sections[i] === "skills") return "experience"
        if (sections[i] === "founded") return "projects"
        if (sections[i] === "writing") return "blog"
        return sections[i]
      }
    }
    return "home"
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      const bar = progressRef.current
      if (!bar) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    const handleScroll = () => {
      updateProgress()
      if (isHome) setActiveSection(determineActiveSection())
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", updateProgress)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", updateProgress)
    }
  }, [determineActiveSection, isHome])

  const current = isHome ? activeSection : "blog"

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/60 bg-background/60 shadow-[0_1px_0_rgba(255,255,255,0.4)_inset] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/55 dark:shadow-[0_1px_0_rgba(255,255,255,0.05)_inset]">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
        <div ref={progressRef} className="h-full w-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
      </div>
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Phoeurn Kimhor, home">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo-mark.svg`}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-[4px]"
            aria-hidden="true"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = current === item.key

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-[15px] transition-colors",
                    isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.name}
                  {isActive && (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-[3px] h-0.5 bg-primary" />
                  )}
                </Link>
              )
            })}
          </div>
          <ModeToggle />
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ModeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div id="mobile-nav" className="menu-in border-t border-border bg-background md:hidden">
          <nav className="container-page flex flex-col py-2" aria-label="Main">
            {navItems.map((item) => {
              const isActive = current === item.key

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "py-3 text-base transition-colors",
                    isActive ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
