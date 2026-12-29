"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

type Token = { text: string; className?: string }

const HIGHLIGHTERS: Record<string, { re: RegExp; classes: string[] }> = {
  python: {
    re: /(#[^\n]*)|("""[\s\S]*?""")|('''[\s\S]*?''')|("(?:\\.|[^"\\\n])*")|('(?:\\.|[^'\\\n])*')|(\b(?:from|import|as|for|in|if|else|elif|return|def|class|with|not|and|or|is|None|True|False)\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\()/g,
    classes: [
      "text-muted-foreground italic",
      "text-emerald-700 dark:text-emerald-300",
      "text-emerald-700 dark:text-emerald-300",
      "text-emerald-700 dark:text-emerald-300",
      "text-emerald-700 dark:text-emerald-300",
      "text-violet-700 dark:text-violet-300",
      "text-amber-700 dark:text-amber-300",
      "text-sky-700 dark:text-sky-300",
    ],
  },
  bash: {
    re: /(#[^\n]*)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|(\B--?[A-Za-z0-9][A-Za-z0-9-]*)|(\b(?:pip|uv|python3?|khmer-pii)\b)/g,
    classes: [
      "text-muted-foreground italic",
      "text-emerald-700 dark:text-emerald-300",
      "text-emerald-700 dark:text-emerald-300",
      "text-sky-700 dark:text-sky-300",
      "text-violet-700 dark:text-violet-300",
    ],
  },
  text: {
    re: /(<[A-Z_]+(?:_[a-f0-9]+)?>)|(#[^\n]*)/g,
    classes: ["text-rose-600 dark:text-rose-300", "text-muted-foreground italic"],
  },
}

function tokenize(code: string, re: RegExp, classes: string[]): Token[] {
  const tokens: Token[] = []
  let last = 0
  for (const match of code.matchAll(re)) {
    const index = match.index ?? 0
    if (index > last) tokens.push({ text: code.slice(last, index) })
    const groupIndex = match.slice(1).findIndex((group) => group !== undefined)
    tokens.push({ text: match[0], className: classes[groupIndex] })
    last = index + match[0].length
  }
  if (last < code.length) tokens.push({ text: code.slice(last) })
  return tokens
}

export default function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)
  const highlighter = language ? HIGHLIGHTERS[language] : undefined
  const tokens = highlighter ? tokenize(code, highlighter.re, highlighter.classes) : [{ text: code }]

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard unavailable; leave the button in its default state.
    }
  }

  return (
    <div className="group relative">
      <pre className="overflow-x-auto rounded-md border border-border bg-muted/50 p-4 pr-12 font-mono text-sm leading-relaxed">
        <code className={language === "text" ? "text-muted-foreground" : undefined}>
          {tokens.map((token, index) =>
            token.className ? (
              <span key={index} className={token.className}>
                {token.text}
              </span>
            ) : (
              token.text
            ),
          )}
        </code>
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy code"}
        title={copied ? "Copied" : "Copy code"}
        className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/80 text-muted-foreground backdrop-blur transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}
