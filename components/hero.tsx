import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import MinecraftCharacter from "@/components/minecraft-character"

export default function Hero() {
  return (
    <section id="home" className="pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="container-page grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <div>
          <h1 className="hero-in text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Phoeurn Kimhor.
          </h1>
          <p className="hero-in mt-3 font-mono text-base text-primary [animation-delay:60ms]">Data Scientist &amp; AI Engineer</p>
          <p className="hero-in mt-4 max-w-xl text-lg text-muted-foreground [animation-delay:120ms]">
            I build machine learning models, analytics pipelines, and tools for Khmer data. Based in Phnom Penh, Cambodia.
          </p>

          <div className="hero-in mt-7 flex flex-wrap items-center gap-3 [animation-delay:180ms]">
            <Button asChild size="lg" className="h-11 px-5 text-base">
              <Link href="#contact">Get in touch</Link>
            </Button>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-11 w-11" asChild>
                <Link href="https://github.com/kimhorP" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" className="h-11 w-11" asChild>
                <Link href="https://www.linkedin.com/in/kimhor-phoeurn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" className="h-11 w-11" asChild>
                <Link href="mailto:phoeurnkimhor@gmail.com" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <blockquote className="hero-in mt-8 max-w-md border-l-2 border-primary pl-4 [animation-delay:240ms]">
            <p className="text-base">&ldquo;Without data, you&apos;re just a person with an opinion.&rdquo;</p>
            <footer className="mt-1 font-mono text-xs text-muted-foreground">Thomas Redman</footer>
          </blockquote>
        </div>

        <div className="hero-in relative mx-auto aspect-square w-full max-w-[280px] [animation-delay:150ms] md:max-w-none">
          <MinecraftCharacter className="h-full w-full" />
        </div>
      </div>
    </section>
  )
}
