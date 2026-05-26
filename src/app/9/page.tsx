import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage9() {
  const activity = getPartnerPageData(9);
  return <PartnerDetailView activity={activity} currentPageId={9} />;
}
