"use client"

import { ArrowRightIcon, ArrowUpRightIcon, Code2Icon, FolderOpenIcon, ListChecksIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import type { Locale } from "@/content/types"

const stages = [
  {
    icon: FolderOpenIcon, step: 1, tools: ["AGENTS.md", "CLAUDE.md", "Obsidian"],
    title: { nl: "Context", en: "Context" },
    description: { nl: "Kies een aanpak per project en geef je agent de regels en context die hij nodig heeft.", en: "Choose a workflow for the project and give your agent the rules and context it needs." },
    link: { nl: "Lees hoe ik een aanpak kies", en: "See how I choose a workflow" },
  },
  {
    icon: Code2Icon, step: 2, tools: ["Codex", "Claude Code", "Ollama"],
    title: { nl: "Bouwen", en: "Build" },
    description: { nl: "Verdeel het werk over een hoofdmodel en kleine helpers. Gebruik een lokaal model voor privéwerk.", en: "Divide work between the lead model and smaller helpers. Run a local model for private work." },
    link: { nl: "Lees hoe ik modellen inzet", en: "See how I use different models" },
  },
  {
    icon: ListChecksIcon, step: 7, tools: ["Tests", "Browser", "A/B"],
    title: { nl: "Controleren", en: "Verify" },
    description: { nl: "Vergelijk oud en nieuw met dezelfde voorbeelden. Leg vast wat klopt en waar het nog misgaat.", en: "Compare old and new with the same examples. Record what works and where it still fails." },
    link: { nl: "Lees hoe ik A/B test", en: "See how I run an A/B test" },
  },
] as const

export function WorkflowRoute({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0)
  const stage = stages[selected]
  const nl = locale === "nl"
  const guide = nl ? "/gidsen/werkwijze" : "/en/guides/werkwijze"

  return (
    <div className="overflow-hidden rounded-xl border border-foreground/15 bg-card">
      <div role="group" aria-label={nl ? "Kies een fase van de werkwijze" : "Choose a workflow stage"} className="grid grid-cols-3 divide-x border-b">
        {stages.map(({ title, icon: Icon }, index) => (
          <button key={title.en} type="button" aria-pressed={index === selected} aria-controls="workflow-stage"
            onClick={() => setSelected(index)}
            className="relative flex min-h-20 min-w-0 flex-col items-center justify-center gap-1.5 px-1 py-3 text-center text-sm font-bold text-muted-foreground transition-colors hover:bg-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:flex-row sm:gap-3 sm:text-lg">
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {title[locale]}
            {index < stages.length - 1 && <ArrowRightIcon className="ml-auto hidden size-4 shrink-0 opacity-60 lg:absolute lg:right-5 lg:block" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div id="workflow-stage" className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-3">
          <h3 className="font-display text-4xl leading-none font-bold">{stage.title[locale]}</h3>
          <p className="max-w-[52ch] text-base text-pretty text-muted-foreground sm:text-lg">{stage.description[locale]}</p>
          <ul className="flex flex-wrap gap-2 font-mono text-xs">
            {stage.tools.map((tool) => <li key={tool} className="rounded-sm bg-muted px-2 py-1">{tool}</li>)}
          </ul>
        </div>
        <Link href={`${guide}?step=${stage.step}`} className="inline-flex min-h-11 w-fit items-center gap-3 rounded-sm bg-foreground px-4 py-2.5 font-semibold text-background underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          {stage.link[locale]} <ArrowUpRightIcon className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
