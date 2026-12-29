export default function SkillsContent() {
  const skillCategories: { category: string; skills: string[] }[] = [
    {
      category: "Languages",
      skills: ["Python", "SQL", "R", "Bash"],
    },
    {
      category: "Machine Learning",
      skills: ["Scikit-learn", "TensorFlow", "PyTorch", "LSTM", "Model Evaluation"],
    },
    {
      category: "Data Analysis",
      skills: ["Pandas", "NumPy", "Statistics", "Hypothesis Testing", "Feature Engineering"],
    },
    {
      category: "Time Series",
      skills: ["ARIMA", "ARMA", "AR / MA Models", "Economic Forecasting"],
    },
    {
      category: "Visualization & BI",
      skills: ["Power BI", "Matplotlib", "Seaborn", "Plotly", "Dashboards"],
    },
    {
      category: "Data Engineering & Tools",
      skills: ["ETL (Pentaho)", "PostgreSQL", "MySQL", "FastAPI", "Git", "Docker", "Jupyter Notebook"],
    },
  ]

  return (
    <div>
      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Skills</h3>
      <dl className="mt-6 border-t border-border">
        {skillCategories.map((category) => (
          <div
            key={category.category}
            className="grid gap-1 border-b border-border py-3.5 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="field-label pt-0.5">{category.category}</dt>
            <dd>{category.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
