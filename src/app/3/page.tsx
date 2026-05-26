import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage3() {
  const activity = getPartnerPageData(3);
  return <PartnerDetailView activity={activity} currentPageId={3} />;
}
