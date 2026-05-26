import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage8() {
  const activity = getPartnerPageData(8);
  return <PartnerDetailView activity={activity} currentPageId={8} />;
}
