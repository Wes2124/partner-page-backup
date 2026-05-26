import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage1() {
  const activity = getPartnerPageData(1);
  return <PartnerDetailView activity={activity} currentPageId={1} />;
}
