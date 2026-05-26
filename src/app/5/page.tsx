import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage5() {
  const activity = getPartnerPageData(5);
  return <PartnerDetailView activity={activity} currentPageId={5} />;
}
