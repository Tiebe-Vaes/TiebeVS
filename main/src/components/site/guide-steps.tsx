"use client"

import { useState } from "react"
import type { Guide } from "@/content/guides"
import type { Locale } from "@/content/types"

export function GuideSteps({ guide, locale, initialStep }: { guide: Guide; locale: Locale; initialStep: number }) {
  const [selected, setSelected] = useState(initialStep)
  const [copied, setCopied] = useState(false)
  const step = guide.steps[selected]
  const nl = locale === "nl"
  const example = step.command ?? step.prompt?.[locale]

  return (
    <section className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="flex flex-col gap-2" role="group" aria-label={nl ? "Kies een stap" : "Choose a step"}>
        {guide.steps.map((item, i) => (
          <button
            key={item.title.en}
            type="button"
            aria-pressed={selected === i}
            onClick={() => { setCopied(false); setSelected(i) }}
            className="rounded-sm border px-4 py-3 text-left hover:bg-muted aria-pressed:bg-muted"
          >
            {guide.kind === "steps" && <span className="mr-2 font-mono text-muted-foreground">{i + 1}.</span>}
            {item.title[locale]}
          </button>
        ))}
      </div>
      <div className="min-w-0 space-y-5 rounded-sm border bg-card p-5 sm:p-7">
        <h2 className="font-display text-3xl font-bold">{step.title[locale]}</h2>
        <p className="leading-relaxed">{step.action[locale]}</p>
        {example && (
          <div className="rounded-sm border bg-muted p-3">
            <pre className={step.command ? "overflow-x-auto text-sm" : "whitespace-pre-wrap text-sm"}><code>{example}</code></pre>
            <button type="button" className="mt-2 rounded-sm border px-3 py-2 text-sm"
              onClick={async () => { await navigator.clipboard.writeText(example); setCopied(true) }}>
              {copied ? (nl ? "Gekopieerd" : "Copied") : (step.command ? (nl ? "Kopieer commando" : "Copy command") : (nl ? "Kopieer voorbeeldprompt" : "Copy example prompt"))}
            </button>
          </div>
        )}
        <p className="border-l-2 border-current pl-3"><strong>{nl ? "Controle" : "Check"}.</strong> {step.check[locale]}</p>
        {step.link && <a className="inline-block underline underline-offset-4" href={step.link.url}>{step.link.label} ↗</a>}
      </div>
    </section>
  )
}
