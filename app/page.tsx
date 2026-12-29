import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Lab from "@/components/lab"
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
      <Lab />
      <Education />
      <BlogTeaser />
      <Contact />
    </div>
  )
}
