"use client";

import Link from "next/link";
import Image from "next/image";
import {
  getPartnerPageData,
  PARTNER_PAGE_IDS,
  type PartnerActivity,
  type PartnerPageId,
} from "@/data/partner-pages";
import { getImageSrcSet, getImageUrl } from "@/lib/image-url";
import PhotoGallery from "./PhotoGallery";

const CATEGORY_STYLES: Record<string, string> = {
  various: "bg-gray-100 text-gray-700",
  "best-seller": "bg-amber-100 text-amber-700",
  air: "bg-sky-100 text-sky-700",
  unique: "bg-purple-100 text-purple-700",
  sea: "bg-blue-100 text-blue-700",
  east: "bg-teal-100 text-teal-700",
  "south west": "bg-rose-100 text-rose-700",
  land: "bg-green-100 text-green-700",
};

const CATEGORY_LABELS: Record<string, string> = {
  various: "Various",
  "best-seller": "Best Seller",
  air: "Air",
  unique: "Unique",
  sea: "Sea",
  east: "East",
  "south west": "South West",
  land: "Land",
};

function CategoryBadges({ categories }: { categories: string[] }) {
  const visible = categories.filter((c) => c !== "all");
  if (visible.length === 0) return null;
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {visible.map((cat) => (
        <span
          key={cat}
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            CATEGORY_STYLES[cat.toLowerCase()] ?? "bg-gray-100 text-gray-700"
          }`}
        >
          {CATEGORY_LABELS[cat.toLowerCase()] ??
            cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, " ")}
        </span>
      ))}
    </div>
  );
}

function DurationIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}
function DifficultyIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}
function LocationIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function InfoItem({
  icon,
  label,
  value,
  bordered,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  bordered?: boolean;
}) {
  return (
    <div className={bordered ? "py-3 border-b border-gray-100 last:border-0" : "py-2"}>
      <div className="flex items-center gap-2 text-gray-500 mb-1">
        <span className="text-gray-400">{icon}</span>
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-medium pl-7 text-gray-900">{value}</p>
    </div>
  );
}

function getPageHref(pageId: PartnerPageId): string {
  return pageId === 1 ? "/" : `/${pageId}`;
}

interface PartnerDetailViewProps {
  activity: PartnerActivity;
  currentPageId: PartnerPageId;
}

export default function PartnerDetailView({ activity, currentPageId }: PartnerDetailViewProps) {
  const [lat, lng] = activity.coordinates;
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  const activityCategories = [activity.region, ...activity.categories.filter((c) => c !== "all")];
  const heroSrc = activity.heroImage ?? getImageUrl(activity.images[0], { width: 1200, quality: 75 });
  const otherPages = PARTNER_PAGE_IDS.filter((id) => id !== currentPageId).map((id) => ({
    id,
    data: getPartnerPageData(id),
    href: getPageHref(id),
  }));

  return (
    <main id="main-content" className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between h-14">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-900">Partner Page</span>
            <nav className="flex items-center gap-1">
              {PARTNER_PAGE_IDS.map((id) => {
                const isActive = id === currentPageId;
                const href = getPageHref(id);
                return (
                  <Link
                    key={id}
                    href={href}
                    className={`min-w-[2.25rem] h-8 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "text-gray-600 hover:text-orange-500 hover:bg-gray-100"
                    }`}
                  >
                    {id}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <section className="relative h-[44svh] min-h-[242px] md:h-[42vh] md:min-h-[286px] flex items-end">
        {activity.heroImage ? (
          <img
            src={activity.heroImage}
            alt={activity.name}
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        ) : (
          <img
            src={getImageUrl(activity.images[0], { width: 1200, quality: 75 })}
            srcSet={getImageSrcSet(activity.images[0], { widths: [800, 1200, 1600, 2000], quality: 72 })}
            sizes="100vw"
            alt={activity.name}
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 w-full pb-8 md:pb-12 px-4 pt-[calc(env(safe-area-inset-top)+4rem)]">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">{activity.name}</h1>
            <CategoryBadges categories={activityCategories} />
          </div>
        </div>
      </section>

      <section className="pt-6 md:pt-8 pb-12 md:pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-8 md:space-y-10">
              <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed border-l-4 border-orange-500 pl-6">
                {activity.tagline}
              </p>
              <div className="prose prose-lg max-w-none text-left md:text-justify">
                {activity.description.map((paragraph, index) => (
                  <p key={index} className="text-gray-600 text-[15px] leading-7 mb-4">{paragraph}</p>
                ))}
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Highlights</h2>
                <ul className="grid md:grid-cols-2 gap-3">
                  {activity.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Photo Gallery</h2>
                <PhotoGallery images={activity.images} title={activity.name} />
              </div>
              {activity.included && activity.included.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">What&apos;s Included</h2>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {activity.included.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckIcon />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">What to Bring</h2>
                <div className="flex flex-wrap gap-2">
                  {activity.whatToBring.map((item, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              {(activity.tipsLogo && activity.tipsTitle) || currentPageId === 1 ? (
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 md:p-8 border border-orange-100 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    {activity.tipsLogo ? (
                      <Image
                        src={activity.tipsLogo}
                        alt=""
                        width={81}
                        height={81}
                        className="flex-shrink-0 object-contain"
                      />
                    ) : (
                      <Image
                        src="/ahl-logo.png"
                        alt="Mauritius Helicopter Limited"
                        width={54}
                        height={54}
                        className="flex-shrink-0 object-contain"
                      />
                    )}
                    {activity.tipsTitle ?? "Tips from Mauritius Helicopter Limited"}
                  </h2>
                  <ul className="space-y-3">
                    {activity.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 md:p-8 border border-orange-100 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Tips</h2>
                  <ul className="space-y-3">
                    {activity.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Make a Booking</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      We don&apos;t handle bookings. Reservations are completed on partner sites, where you&apos;ll
                      be securely redirected to finalize your activity or stay.
                    </p>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      href={activity.bookingUrl ?? "#"}
                      target={activity.bookingUrl ? "_blank" : undefined}
                      rel={activity.bookingUrl ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center justify-center min-h-[48px] w-full bg-orange-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Information</h3>
                  <div className="space-y-1">
                    {activity.location && (
                      <InfoItem icon={<LocationIcon />} label="Location" value={activity.location} bordered />
                    )}
                    {activity.duration && (
                      <InfoItem icon={<DurationIcon />} label="Duration" value={activity.duration} bordered />
                    )}
                    {activity.bestTime && (
                      <InfoItem icon={<CalendarIcon />} label="Best Time" value={activity.bestTime} bordered />
                    )}
                    {activity.difficulty && (
                      <InfoItem icon={<DifficultyIcon />} label="Difficulty" value={activity.difficulty} bordered />
                    )}
                  </div>
                </div>
                <section className="space-y-4" aria-label={`Map and directions for ${activity.name}`}>
                  <div className="w-full aspect-square rounded-lg bg-gray-100 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">Map</span>
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center min-h-[48px] py-3 rounded-lg font-semibold transition-colors bg-white border border-gray-300 text-gray-900 hover:bg-gray-50"
                  >
                    Get Directions
                  </a>
                </section>
                <div className="text-center">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center min-h-[48px] gap-2 w-full bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Explore More Activities
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {otherPages.length > 0 && (
        <section className="py-10 md:py-12 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">More Partner Pages</h2>
            <p className="text-gray-600 mb-8">Explore other activities and places</p>
            <div className="grid md:grid-cols-3 gap-5 md:gap-6">
              {otherPages.map(({ id, data, href }) => (
                <Link
                  key={id}
                  href={href}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    {data.heroImage ? (
                      <img
                        src={data.heroImage}
                        alt={data.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <img
                        src={getImageUrl(data.images[0], { width: 400, quality: 75 })}
                        srcSet={getImageSrcSet(data.images[0], { widths: [320, 400, 800], quality: 66 })}
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        alt={data.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                      {data.name}
                    </h3>
                    <p className="text-[13px] text-gray-600 leading-snug mt-1 line-clamp-2">{data.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="bg-black py-8 text-center text-white/80 text-sm">
        <p>Partner Page — {activity.name}</p>
      </footer>
    </main>
  );
}
