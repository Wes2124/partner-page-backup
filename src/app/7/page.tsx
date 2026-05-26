import { getPartnerPageData } from "@/data/partner-pages";
import PartnerDetailView from "@/components/PartnerDetailView";

export default function PartnerPage7() {
  const activity = getPartnerPageData(7);
  return <PartnerDetailView activity={activity} currentPageId={7} />;
}
