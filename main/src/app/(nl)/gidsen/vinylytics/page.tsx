import { GuidePage } from "@/components/site/guide-page"
import { vinylyticsGuide } from "@/content/guides"

export const metadata = { title: vinylyticsGuide.title.nl }

export default function Page() {
  return <GuidePage guide={vinylyticsGuide} locale="nl" slug="vinylytics" />
}
