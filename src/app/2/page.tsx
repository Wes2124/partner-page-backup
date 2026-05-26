import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage2() {
  const activity = getPartnerPageData(2);
  return <PartnerDetailView activity={activity} currentPageId={2} />;
}
