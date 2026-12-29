import { withBase } from "@/lib/utils"

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Education</h2>

        <div className="mt-6 flex items-start gap-5">
          <img
            src={withBase("/itc-logo.png")}
            alt="Institute of Technology of Cambodia logo"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 object-contain"
          />
          <div>
            <h3 className="text-lg font-semibold">Engineering Degree in Data Science</h3>
            <p className="text-muted-foreground">Institute of Technology of Cambodia</p>
            <p className="mt-1 font-mono text-sm text-muted-foreground">2021 - 2026</p>
            <p className="mt-2 text-muted-foreground">GPA 4.0, top 3 in 5th year</p>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Coursework: statistics, machine learning, NLP, time series and forecasting, databases, data visualization,
              cloud computing, information retrieval, and a final-year internship.
            </p>
          </div>
        </div>

        <div className="mt-10 flex max-w-3xl items-start gap-5 border-t border-border pt-6">
          <img
            src={withBase("/hssr-photo.jpg")}
            alt="Hun Sen Siemreap High School entrance"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-md object-cover"
          />
          <div>
            <h3 className="text-lg font-semibold">Hun Sen Siemreap High School</h3>
            <p className="mt-1 font-mono text-sm text-muted-foreground">2016 - 2021</p>
            <p className="mt-2 text-muted-foreground">Grade A, percentile rank 98.784</p>
          </div>
        </div>
      </div>
    </section>
  )
}
