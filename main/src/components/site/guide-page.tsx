import Link from "next/link"
import type { Guide } from "@/content/guides"
import type { Locale } from "@/content/types"
import { GuideSteps } from "./guide-steps"

export function GuidePage({ guide, locale, slug, initialStep = 0 }: { guide: Guide; locale: Locale; slug: string; initialStep?: number }) {
  const nl = locale === "nl"
  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
      <nav className="flex justify-between gap-4 text-sm">
        <Link className="underline underline-offset-4" href={nl ? "/" : "/en"}>← Portfolio</Link>
        <Link className="underline underline-offset-4" href={nl ? `/en/guides/${slug}` : `/gidsen/${slug}`}>{nl ? "English" : "Nederlands"}</Link>
      </nav>
      <header className="my-10 max-w-2xl space-y-4">
        <h1 className="text-balance font-display text-4xl font-bold sm:text-6xl">{guide.title[locale]}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{guide.intro[locale]}</p>
      </header>
      <GuideSteps key={initialStep} guide={guide} locale={locale} initialStep={initialStep} />
    </main>
  )
}
