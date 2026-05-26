import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage6() {
  const activity = getPartnerPageData(6);
  return <PartnerDetailView activity={activity} currentPageId={6} />;
}
