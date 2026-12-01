"use client"

import { ArrowUpRightIcon, BookOpenIcon, ChevronDownIcon, LockKeyholeIcon, MessageCircleIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { Locale, Localized } from "@/content/types"
import styles from "./tverse-demo.module.css"

type Example = {
  label: Localized
  question: Localized
  answer: Localized
  source?: string
  passage?: Localized
}

const examples: Example[] = [
  {
    label: { nl: "Projectbesluit", en: "Project decision" },
    question: { nl: "Waarom koos project Kompas voor SQLite?", en: "Why did Project Compass choose SQLite?" },
    answer: { nl: "Kompas draait op één server. Met SQLite blijft er één databasebestand over om mee te nemen in de back-up.", en: "Compass runs on one server. SQLite leaves a single database file to include in the backup." },
    source: "Kompas / ADR-03.md",
    passage: { nl: "Besluit · Eén server en één databasebestand voor een eenvoudige back-up.", en: "Decision · One server and one database file for a simple backup." },
  },
  {
    label: { nl: "Vaknotitie", en: "Study note" },
    question: { nl: "Wat linkt ARP aan elkaar?", en: "What does ARP map?" },
    answer: { nl: "ARP zoekt op het lokale netwerk het MAC-adres dat bij een IPv4-adres hoort.", en: "ARP finds the MAC address that belongs to an IPv4 address on the local network." },
    source: "Netwerken / ARP.md",
    passage: { nl: "ARP · Adresresolutie van IPv4 naar een MAC-adres op het lokale netwerk.", en: "ARP · Address resolution from IPv4 to a MAC address on the local network." },
  },
  {
    label: { nl: "Zonder bewijs", en: "Missing evidence" },
    question: { nl: "Wanneer gaat Kompas live?", en: "When will Compass go live?" },
    answer: { nl: "Ik vond geen bevestigde lanceringsdatum in de voorbeeldnotities.", en: "I found no confirmed launch date in the sample notes." },
  },
]

export function TverseDemo({ locale }: { locale: Locale }) {
  const nl = locale === "nl"
  const [selected, setSelected] = useState(0)
  const [phase, setPhase] = useState<"searching" | "answering" | "ready">("ready")
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const example = examples[selected]

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function choose(index: number) {
    timers.current.forEach(clearTimeout)
    setSelected(index)
    setPhase("searching")
    timers.current = [
      setTimeout(() => setPhase("answering"), 320),
      setTimeout(() => setPhase("ready"), 770),
    ]
  }

  return (
    <section id="tverse" aria-labelledby="tverse-title" className={`${styles.palette} isolate my-5 grid scroll-mt-24 gap-7 overflow-hidden rounded-xl border border-[var(--tv-border)] bg-[var(--tv-canvas)] p-5 text-[var(--tv-text)] sm:p-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-10 lg:p-10`}>
      <div>
        <h2 id="tverse-title" className="font-display text-6xl leading-none font-extrabold sm:text-7xl">TVerse</h2>
        <p className="mt-3 text-2xl leading-tight font-semibold text-pretty">
          {nl ? "Vragen stellen aan mijn Obsidian-vault." : "Ask questions about my Obsidian vault."}
        </p>
        <p className="mt-3 max-w-[43ch] text-base text-pretty text-[var(--tv-muted)]">
          {nl ? "Via Tailscale vraag ik op mijn gsm iets over een project of vak. Mijn thuisserver zoekt de passages op en Ollama antwoordt met bronverwijzingen." : "Over Tailscale, I can ask about a project or course from my phone. My home server finds the passages and Ollama answers with citations."}
        </p>
        <div className="mt-5 flex items-center gap-2 text-sm text-[var(--tv-accent)]">
          <LockKeyholeIcon className="size-4 shrink-0" aria-hidden="true" />
          {nl ? "Interactieve demo met fictieve notities" : "Interactive demo with fictional notes"}
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--tv-composer-border)] bg-[var(--tv-canvas)] shadow-xl shadow-black/25">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--tv-header-border)] bg-[var(--tv-header)] px-4 py-2.5 sm:px-5">
          <span className="flex items-center gap-2 text-sm font-bold"><MessageCircleIcon className="size-4 text-[var(--tv-accent)]" aria-hidden="true" /> {nl ? "Vraag het aan TVerse" : "Ask TVerse"}</span>
          <div className={styles.metaballs} data-phase={phase} aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="flex min-h-[15rem] flex-col gap-3 px-4 py-4 sm:px-5">
          <div className="self-end rounded-2xl rounded-br-sm bg-[var(--tv-surface)] px-3 py-2 text-sm sm:text-base">
            {example.question[locale]}
          </div>
          <div aria-live="polite" aria-atomic="true" className="text-sm leading-relaxed text-[var(--tv-text)] sm:text-base">
            {phase === "ready" ? (
              <p>{example.answer[locale]} {example.source && <span className="font-mono text-sm text-[var(--tv-accent)]">[1]</span>}</p>
            ) : (
              <p className="text-[var(--tv-muted)]">{phase === "searching" ? (nl ? "Bronnen zoeken…" : "Looking up sources…") : (nl ? "Antwoord opstellen…" : "Drafting the answer…")}</p>
            )}
          </div>
          {phase === "ready" && example.source && example.passage && (
            <details key={example.source} className="group min-w-0 self-start rounded-md border border-[var(--tv-border)] bg-[var(--tv-source)] text-sm">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-3 py-2 text-[var(--tv-accent)] focus-visible:outline-2 focus-visible:outline-[var(--tv-focus)] [&::-webkit-details-marker]:hidden">
                <BookOpenIcon className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">[1] {example.source}</span>
                <ChevronDownIcon className="size-3.5 shrink-0 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="border-t border-[var(--tv-border)] px-3 py-2 text-[var(--tv-muted)]">{example.passage[locale]}</p>
            </details>
          )}
        </div>
        <div role="group" aria-label={nl ? "Voorbeeldvragen" : "Example questions"} className="flex flex-wrap gap-2 border-t border-[var(--tv-header-border)] bg-[var(--tv-composer)] p-3 sm:px-5">
          {examples.map((item, index) => (
            <button key={item.label.en} type="button" aria-pressed={index === selected} onClick={() => choose(index)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--tv-composer-border)] px-3 text-sm text-[var(--tv-accent)] hover:bg-[var(--tv-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tv-focus)] aria-pressed:border-[var(--tv-send)] aria-pressed:bg-[var(--tv-send)] aria-pressed:text-[var(--tv-send-text)]">
              {item.label[locale]} <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
