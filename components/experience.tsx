import Skills from "./skills-content"

export default function Experience() {
  const experiences = [
    {
      title: "Staff, Data & Analytics Unit",
      company: "FTB Bank",
      period: "Jan 2027 - Present",
      achievements: [
        "Build dashboards and recurring reports on financial and operational metrics",
        "Define metrics, data quality checks, and reusable queries so numbers stay consistent",
      ],
    },
    {
      title: "Staff, Financial Performance Management Unit",
      company: "FTB Bank",
      period: "Feb 2026 - Nov 2026",
      achievements: [
        "Automated recurring financial reports with VBA, cutting processing time by up to 75%",
        "Built a Power BI dashboard replacing PowerPoint and Excel reports",
        "Standardized reporting templates and tracked budget against actuals",
      ],
    },
    {
      title: "Data Science Intern",
      company: "Ministry of Environment",
      period: "Jul 2025 - Oct 2025",
      achievements: [
        "Built a data management platform replacing inconsistent Google Sheets for wastewater data",
        "Designed a PostgreSQL database with a React and FastAPI interface for data entry, storage, and visualization",
        "Helped build an AI agent to query data and generate reports",
        "Ran data quality checks to catch errors and keep records consistent",
      ],
    },
    {
      title: "Research Assistant",
      company: "Cambodia Academy of Digital Technology",
      period: "Aug 2024 - Sep 2024",
      achievements: [
        "Collected and annotated Khmer scene-text images across Phnom Penh",
        "Applied YOLOv8 for scene text detection on the annotated Khmer dataset",
      ],
    },
  ]

  return (
    <section id="experience" className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Experience</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Industry and research roles in data, analytics, and financial reporting.
        </p>

        <ol className="mt-10 border-l border-border">
          {experiences.map((experience) => (
            <li key={experience.title} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[4px] top-2 h-2 w-2 rounded-[2px] bg-primary ring-4 ring-background"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <div>
                  <h3 className="text-lg font-semibold">{experience.title}</h3>
                  <p className="text-muted-foreground">{experience.company}</p>
                </div>
                <p className="font-mono text-sm text-muted-foreground">{experience.period}</p>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-muted-foreground">
                {experience.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div id="skills" className="mt-16">
          <Skills />
        </div>
      </div>
    </section>
  )
}
