export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/70 py-6">
      <div className="container-page flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {currentYear} Phoeurn Kimhor</p>
        <p>Phnom Penh, Cambodia</p>
      </div>
    </footer>
  )
}
