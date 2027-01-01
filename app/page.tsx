import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Founded from "@/components/founded"
import BlogTeaser from "@/components/blog-teaser"
import Education from "@/components/education"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Founded />
      <Education />
      <BlogTeaser />
      <Contact />
    </div>
  )
}
