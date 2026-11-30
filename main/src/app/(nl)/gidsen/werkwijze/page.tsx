import { GuidePage } from "@/components/site/guide-page"
import { workflowGuide } from "@/content/guides"

export const metadata = { title: workflowGuide.title.nl }

export default function Page() {
  return <GuidePage guide={workflowGuide} locale="nl" slug="werkwijze" />
}
