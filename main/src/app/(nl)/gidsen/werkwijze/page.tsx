import { GuidePage } from "@/components/site/guide-page"
import { workflowGuide, workflowGuideStep } from "@/content/guides"

export const metadata = { title: workflowGuide.title.nl }

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string | string[] }> }) {
  const { step } = await searchParams
  return <GuidePage guide={workflowGuide} locale="nl" slug="werkwijze" initialStep={workflowGuideStep(step)} />
}
