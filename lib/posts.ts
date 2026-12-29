export type PostBlock =
  | { type: "p"; text: string }
  | { type: "code"; language?: "python" | "bash" | "text"; code: string }

export type Post = {
  slug: string
  title: string
  date: string // ISO date, e.g. "2026-12-29"
  summary: string
  tags?: string[]
  image?: string
  imageAlt?: string
  blocks: PostBlock[]
}

export const posts: Post[] = [
  {
    slug: "khmer-pii",
    title: "Redacting Khmer PII before it reaches an LLM",
    date: "2026-12-29",
    summary:
      "A short guide to detecting, redacting, and pseudonymizing Khmer and mixed-script personal data before text goes to a model or agent.",
    tags: ["Khmer", "Privacy", "NLP", "Python"],
    image: "/projects/khmer-pii.jpg",
    imageAlt:
      "GitHub card for kimhorP/khmer-pii: redact and pseudonymize Khmer and mixed-script PII before text goes to an LLM or agent",
    blocks: [
      {
        type: "p",
        text: "Most PII tools are built for English. They have no recognizers for Cambodian phone numbers, national IDs, bank accounts, or Khmer-script names, and running an English NER model on Khmer text mostly produces confident noise. khmer-pii is a Python library and CLI that cleans Khmer and mixed-script text before it is sent to a model or agent. It needs Python 3.9 or newer, and the base install depends only on phonenumbers.",
      },
      { type: "code", language: "bash", code: "pip install khmer-pii\n# or with uv\nuv add khmer-pii" },
      {
        type: "p",
        text: "Start by seeing what it finds. `analyze()` returns a list of results sorted by position, each with an `entity_type`, `start`, `end`, and `score`:",
      },
      {
        type: "code",
        language: "python",
        code: 'from khmer_pii import analyze\n\ntext = "លោក សុខ ដារា ទូរសព្ទ 012 345 678"\nfor result in analyze(text):\n    print(result.entity_type, result.start, result.end, text[result.start : result.end])',
      },
      { type: "code", language: "text", code: "PERSON 4 12 សុខ ដារា\nPHONE_NUMBER 21 32 012 345 678" },
      {
        type: "p",
        text: "Other entity types include `KH_NATIONAL_ID`, `KH_BANK_ACCOUNT`, `KH_PASSPORT`, `ADDRESS`, `EMAIL_ADDRESS`, and labeled `DATE_OF_BIRTH`. Remember that detection output contains the original values, so do not send it anywhere either.",
      },
      {
        type: "p",
        text: "If you only need to strip the data before a prompt, use `redact()`. Each span is replaced with a placeholder and the original is gone for good:",
      },
      {
        type: "code",
        language: "python",
        code: 'from khmer_pii import redact\n\ntext = "លោក សុខ ដារា ទូរសព្ទ 012 345 678"\nresult = redact(text)\nprint(result.text)\n# លោក <PERSON> ទូរសព្ទ <PHONE_NUMBER>',
      },
      {
        type: "p",
        text: "Send `result.text` to the model. The CLI does the same job from a file, with `--style placeholder`, `redact`, or `mask`:",
      },
      { type: "code", language: "bash", code: "khmer-pii redact sample.txt --style mask --out sanitized.txt" },
      {
        type: "p",
        text: "When you need the model's answer to read normally, pseudonymize instead. `Pseudonymizer` swaps spans for opaque tokens, saves the mapping in a local vault, and `rehydrate()` puts the real values back in the response:",
      },
      {
        type: "code",
        language: "python",
        code: 'from khmer_pii import Pseudonymizer\n\nvault = Pseudonymizer()\nprompt = vault.pseudonymize("លោក សុខ ដារា ទូរសព្ទ 012 345 678")\nprint(prompt.text)\n# លោក <PERSON_...> ទូរសព្ទ <PHONE_NUMBER_...>\n\nvault.save("vault.json")\n\n# Send prompt.text to your LLM, then restore tokens in the reply.\nresponse = f"{prompt.text} បានទទួល។"\nprint(vault.rehydrate(response))\n# លោក សុខ ដារា ទូរសព្ទ 012 345 678 បានទទួល។',
      },
      {
        type: "p",
        text: "The CLI covers the same flow with `pseudonymize input.txt --vault vault.json --out pseudonymized.txt` and `rehydrate pseudonymized.txt --vault vault.json`. To try it in a browser, run `khmer-pii demo`, which serves a local page on loopback that never uploads pasted text.",
      },
      {
        type: "p",
        text: "A few things to know before you rely on it. Detection is heuristic, not a trained Khmer NER model: bare names outside the lexicon are missed, and address spans in unsegmented prose can over-capture. For mixed Khmer and English documents with Latin-script names, install the optional spaCy extra and pass `--profile bilingual` or `--spacy-model en_core_web_sm`. The vault stores original PII in plaintext and has no lock, so protect it like the source data, keep it out of prompts, and never commit it to git. The package is on PyPI at version 0.2.1, or you can read the docs and source on GitHub.",
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}
