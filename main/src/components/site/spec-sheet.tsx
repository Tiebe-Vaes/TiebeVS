"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowDownIcon, ArrowUpRightIcon, Gamepad2Icon, LockIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Dictionary } from "@/content/dictionary"
import type { Locale, Project } from "@/content/types"
import { DeviceGallery } from "./device-gallery"
import { TechIcon } from "./tech-icon"

const HairlineFigure = dynamic(() => import("./hairline-figure"), {
  ssr: false,
  loading: () => <div className="aspect-[5/4] w-full" />,
})

export function SpecSheet({
  project,
  locale,
  labels,
  onOpenChange,
}: {
  project: Project | null
  locale: Locale
  labels: { sheet: Dictionary["sheet"]; catalogue: Dictionary["catalogue"] }
  onOpenChange: (open: boolean) => void
}) {
  const { sheet, catalogue } = labels
  const mediaFirst = project?.slug === "dashboard" && project.images?.[0]?.endsWith(".mp4")
  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      {project ? (
        <DialogContent closeLabel={sheet.close} className="max-h-[calc(100dvh-2rem)] grid-cols-[minmax(0,1fr)] gap-0 overflow-y-auto p-0 sm:max-w-4xl">
          {mediaFirst && <Gallery project={project} sheet={sheet} />}
          <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <FigurePanel project={project} label={(catalogue.figures as Record<string, string>)[project.slug]} />

            <div className="flex flex-col gap-5 p-5 md:p-7">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-muted-foreground tabular">Art. {project.artNo}</span>
                <DialogTitle className="font-display text-4xl leading-none font-bold">{project.name}</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {project.category[locale]}
                </DialogDescription>
              </div>

              <p className="text-base leading-relaxed text-pretty">{project.details[locale]}</p>

              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 border-t pt-4 text-sm">
                {project.years ? (
                  <>
                    <dt className="font-mono text-xs text-muted-foreground uppercase">{sheet.years}</dt>
                    <dd className="tabular">{project.years}</dd>
                  </>
                ) : null}
                {project.team ? (
                  <>
                    <dt className="font-mono text-xs text-muted-foreground uppercase">{sheet.team}</dt>
                    <dd>{project.team[locale]}</dd>
                  </>
                ) : null}
                {project.role ? (
                  <>
                    <dt className="font-mono text-xs text-muted-foreground uppercase">{sheet.myPart}</dt>
                    <dd>{project.role[locale]}</dd>
                  </>
                ) : null}
                <dt className="font-mono text-xs text-muted-foreground uppercase">{sheet.stack}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li key={tech}>
                        <Badge variant="outline" className="gap-1.5 font-normal">
                          <TechIcon name={tech} />
                          {tech}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </dd>
              </dl>

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: "tag", size: "lg" })}
                  >
                    <Gamepad2Icon data-icon="inline-start" aria-hidden="true" />
                    {sheet.demo}
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: "ink", size: "lg" })}
                  >
                    <TechIcon name="GitHub" />
                    {sheet.repo}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <LockIcon className="size-3.5" aria-hidden="true" />
                    {sheet.noRepo}
                  </span>
                )}
                {project.slug === "vinylytics" && (
                  <Link href={locale === "nl" ? "/gidsen/vinylytics" : "/en/guides/vinylytics"}
                    className={buttonVariants({ variant: "outline", size: "lg" })}>
                    {locale === "nl" ? "How-to · Zelf proberen" : "How-to · Try it yourself"}
                  </Link>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                  >
                    {sheet.live}
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          {project.flow && (
            <section className="flex flex-col gap-4 border-t p-5 md:p-7">
              <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                {project.flow.title[locale]}
              </h3>
              <ol className="mx-auto flex w-full max-w-md flex-col gap-2">
                {project.flow.steps.map((step, index) => (
                  <li key={step.en} className="flex flex-col items-center gap-2">
                    {index > 0 && <ArrowDownIcon aria-hidden="true" className="size-4 text-muted-foreground" />}
                    <span className="w-full rounded-sm border bg-card px-4 py-2.5 text-center text-sm">
                      {step[locale]}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}
          {!mediaFirst && project.images?.length ? <Gallery project={project} sheet={sheet} /> : null}
        </DialogContent>
      ) : null}
    </Dialog>
  )
}

/** The project's figure, first thing in the sheet; screenshots come below. */
const ignore = () => {}

function FigurePanel({ project, label }: { project: Project; label: string }) {
  return (
    <div className="hairline-plate flex flex-col justify-center border-b bg-card md:border-r md:border-b-0">
      <HairlineFigure name={project.figure} label={label} onRead={ignore} />
    </div>
  )
}

function Gallery({ project, sheet }: { project: Project; sheet: Dictionary["sheet"] }) {
  return (
    <section aria-label={sheet.images} className="flex flex-col gap-4 border-t p-5 md:p-7">
      <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">{sheet.images}</h3>
      <DeviceGallery project={project} labels={sheet} />
    </section>
  )
}
