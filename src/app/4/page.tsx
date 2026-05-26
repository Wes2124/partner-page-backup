import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage4() {
  const activity = getPartnerPageData(4);
  return <PartnerDetailView activity={activity} currentPageId={4} />;
}
