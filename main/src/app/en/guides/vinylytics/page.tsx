import { GuidePage } from "@/components/site/guide-page"
import { vinylyticsGuide } from "@/content/guides"

export const metadata = { title: vinylyticsGuide.title.en }

export default function Page() {
  return <GuidePage guide={vinylyticsGuide} locale="en" slug="vinylytics" />
}
