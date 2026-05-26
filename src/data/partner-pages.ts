/**
 * Data for all partner pages. Page 1 = helicopter (MHL), 2–4 from mauritius-explored,
 * 5–9 = Veranda Resorts hotels (copy and images from veranda-images).
 */

export type PartnerActivity = {
  slug: string;
  name: string;
  region: string;
  coordinates: [number, number];
  tagline: string;
  description: string[];
  highlights: string[];
  tips: string[];
  images: string[];
  categories: string[];
  pricing: { name: string; price: number; description: string }[];
  duration: string;
  location: string;
  bestTime: string;
  difficulty: string;
  whatToBring: string[];
  included?: string[];
  bookingUrl?: string;
  /** Optional custom hero image path (e.g. /helicopter-banner.png) */
  heroImage?: string;
  /** Optional logo path for Tips section (e.g. /catamaran-cruises-mauritius-logo.png) */
  tipsLogo?: string;
  /** Optional title for Tips section (e.g. "Tips from Catamaran Cruise Mauritius") */
  tipsTitle?: string;
};

const PAGE_1: PartnerActivity = {
  slug: "helicopter-tour",
  name: "Mauritius Helicopter Limited",
  region: "Various",
  coordinates: [-20.16, 57.5],
  tagline:
    "Over 35 years of excellence in the sky. Experienced pilots, secure flights, and unforgettable views of Mauritius.",
  description: [
    "Mauritius Helicopter Ltd (MHL) has over 35 years of commercial helicopter operations and is a proud member of the AHL Group. Our experienced pilots deliver secure, memorable flights that showcase the breath-taking beauty of Mauritius.",
    "Our fleet features two Airbus H125 helicopters, offering seamless airport transfers and awe-inspiring sightseeing tours. As part of AHL's vision, we aim to redefine travel in Mauritius and provide an immersive encounter with the island's unparalleled beauty.",
  ],
  highlights: [
    "Over 35 years of commercial helicopter operations",
    "Proud member of the AHL Group",
    "Fleet of two Airbus H125 helicopters",
    "Airport transfers and sightseeing tours",
    "Experienced pilots with secure, memorable flights",
  ],
  tips: [
    "Book the 40-minute tour for the complete island experience",
    "Morning flights offer the clearest visibility",
    "Request a door-off flight for unobstructed photography",
    "The south helipad offers the best value for underwater waterfall tours",
  ],
  images: [
    "corail-helicopter-tour.jpg",
    "helicopter-ride-corail.jpg",
    "helicopter-tour-with-corail.jpg",
    "corail-helicopter-pilot.jpg",
    "helicopter-ride-with-corail.jpg",
    "seaplane-in-the-north-of-mauritius.jpg",
  ],
  categories: ["all", "best-seller", "air", "unique"],
  pricing: [
    { name: "20-min Northern Tour", price: 235, description: "Grand Bay, Coin de Mire, Flat Island" },
    { name: "30-min Coastal Tour", price: 490, description: "East coast and islands" },
    { name: "40-min Complete Tour", price: 350, description: "West, South, underwater waterfall" },
    { name: "60-min Ultimate Tour", price: 495, description: "Full island exploration" },
  ],
  duration: "20 to 60 minutes flight time",
  location: "Airport, Triolet helipad, or hotel pickup",
  bestTime: "Year-round, clear mornings are best",
  difficulty: "Easy",
  included: ["Hotel transfers", "Safety briefing", "Insurance", "Professional pilot"],
  whatToBring: ["Camera", "Sunglasses", "Comfortable clothing"],
  bookingUrl: undefined,
  heroImage: "/helicopter-banner.png",
};

const PAGE_2: PartnerActivity = {
  slug: "catamaran-cruises",
  name: "Catamaran Cruises",
  region: "Various",
  coordinates: [-20.0122, 57.58],
  tagline: "Could this be the best activity throughout your holiday in Mauritius?",
  description: [
    "Today Catamaran Cruises Mauritius offers a variety of cruises for Mauritians and tourists visiting the island. Ranging from the most popular Full day Cruise to Isle aux Cerf's, Ilot Bénitiers and Ilot Gabriel to the more romantic sunset & wedding cruises which have gained in popularity over the last years.",
    "Our sunset and dinner cruises are also very sought after as well as our overnight and live on board cruises which we have recently started to promote. This type of cruise allows the discerning traveler seeking to get away from the hustle and bustle of everyday life to experience the pleasures living onboard of one of our catamarans whilst cruising and discovering the most beautiful settings the island has to offer.",
  ],
  highlights: [
    "Sail on crystal-clear turquoise waters",
    "Snorkeling in pristine marine environments",
    "Delicious BBQ lunch with unlimited drinks",
    "Visit stunning islands and sandbars",
    "Sunset cruises with breathtaking views",
  ],
  tips: [
    "Book a sunset cruise for magical photography opportunities",
    "Bring reef-safe sunscreen to protect the marine environment",
    "The west coast offers calmer waters most of the year",
    "Consider a live-on-board experience for a unique adventure",
  ],
  images: [
    "/fleet-island-hopper.png",
    "/fleet-miss-stress.png",
    "/fleet-madiana-2.png",
    "/about-us-1.png",
    "/about-us-2.png",
    "/about-us-3.png",
  ],
  tipsLogo: "/catamaran-cruises-mauritius-logo.png",
  tipsTitle: "Tips from Catamaran Cruise Mauritius",
  categories: ["all", "best-seller", "sea"],
  pricing: [
    { name: "Sunset Cruise (North)", price: 29, description: "Departs from Grand Bay" },
    { name: "Ilot Gabriel Cruise", price: 39, description: "Full day with lunch & drinks" },
    { name: "Dolphins + Bénitiers Island", price: 55, description: "See dolphins in their natural habitat" },
    { name: "Ile aux Cerfs Cruise", price: 59, description: "Visit the famous paradise island" },
    { name: "Live on Board", price: 790, description: "Overnight sailing experience" },
  ],
  duration: "Full day (8:30am - 4:30pm) or Sunset (3pm - 7pm)",
  location: "Departures from Grand Bay, Trou d'Eau Douce, or Black River",
  bestTime: "Year-round, best conditions May to December",
  difficulty: "Easy",
  included: ["Transfers from hotel", "BBQ lunch", "Unlimited drinks", "Snorkeling equipment", "Professional crew"],
  whatToBring: ["Swimwear", "Towel", "Sunscreen", "Camera", "Hat"],
  bookingUrl: undefined,
};

const PAGE_3: PartnerActivity = {
  slug: "paradis-beachcomber-mauritius",
  name: "Paradis Beachcomber Mauritius",
  region: "South West",
  coordinates: [-20.452, 57.312],
  tagline: "The ultimate Leisure resort in Mauritius. The favourite destination for families.",
  description: [
    "If you are dreaming of an outstanding luxury holiday for your family, look no further than the Paradis Beachcomber Golf Resort & Spa. An exemplary luxury hotel, the Paradis Beachcomber, Mauritius, has a number of unique features to offer its guests - the most prominent of which is its superb location on the island's southwestern tip.",
  ],
  highlights: [
    "Luxury resort on the southwestern tip of Mauritius",
    "Paradis Beachcomber Golf Resort & Spa",
    "Superb location with unique features",
    "Family-friendly favourite destination",
    "Outstanding luxury holiday experience",
  ],
  tips: [
    "Book in advance for peak season and family stays",
    "Explore the resort's golf and spa facilities",
    "The southwestern tip offers stunning sunsets",
    "Ideal base for exploring Le Morne and the west coast",
  ],
  images: [
    "/paradis-banner.png",
    "/paradis-2.png",
    "/paradis-3.png",
    "/paradis-5.png",
    "/paradis-6.png",
    "/paradis-7.png",
  ],
  categories: ["all", "sea"],
  pricing: [
    { name: "Resort stay", price: 0, description: "Contact resort for rates and packages" },
  ],
  duration: "Stay",
  location: "Southwestern tip of Mauritius, Le Morne area",
  bestTime: "Year-round",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Sunscreen", "Camera", "Comfortable attire"],
  bookingUrl: undefined,
  heroImage: "/paradis-banner.png",
};

const PAGE_4: PartnerActivity = {
  slug: "lakaz-chamarel",
  name: "Lakaz Chamarel",
  region: "South West",
  coordinates: [-20.440229, 57.373342],
  tagline: "Beyond the beaches and sea — imagine a magical place in the midst of nature.",
  description: [
    "Nestled in the heart of the Black River Gorges, Lakaz Chamarel Exclusive Lodge offers a serene haven in an enchanting landscape. Here, every breath reveals nature's profound beauty, and each corner unveils its secrets.",
    "Live an experience immersed in the heart of Chamarel. Taste the richness of authentic Mauritian flavors, discover tranquility in untouched landscapes, and savor moments of bliss in secluded elegance.",
    "Live the Lakaz experience. Click \"Book Now\" to reserve directly on our website and embark on an unforgettable journey with us.",
  ],
  highlights: [
    "Exclusive lodge in the heart of the Black River Gorges",
    "Serene haven in an enchanting landscape",
    "Authentic Mauritian flavors and dining",
    "Tranquility in untouched, natural surroundings",
    "Secluded elegance and moments of bliss",
  ],
  tips: [
    "Book directly on our website for the best rates",
    "Explore the Chamarel region and nearby attractions",
    "Allow time to fully unwind in the lodge surroundings",
    "Ideal for couples and travellers seeking peace and nature",
  ],
  images: [
    "/lakaz-2.png",
    "/lakaz-3.png",
    "/lakaz-4.png",
    "/lakaz-5.png",
    "/lakaz-6.png",
    "/lakaz-7.png",
  ],
  categories: ["all", "land"],
  pricing: [
    { name: "Lodge stay", price: 0, description: "Reserve directly on our website" },
  ],
  duration: "Stay",
  location: "Black River Gorges, Chamarel",
  bestTime: "Year-round",
  difficulty: "Easy",
  whatToBring: ["Camera", "Comfortable attire", "Sense of adventure"],
  bookingUrl: undefined,
  heroImage: "/lakaz-banner.png",
};

const PAGE_5: PartnerActivity = {
  slug: "veranda-palmar-beach",
  name: "Veranda Palmar Beach",
  region: "East Coast",
  coordinates: [-20.208, 57.778],
  tagline: "Island Dolce Vita",
  description: [
    "A beautiful beachfront treasure on the stunning east coast of Mauritius.",
    "Nestled by swaying filao trees and kissed by clear blue waters, Veranda Palmar Beach is a boutique seaside paradise. This small 3-star resort stretches along soft white sands, offering a peaceful getaway on one of Mauritius' most beautiful lagoons.",
    "Here, tranquility surrounds you, inviting you to relax under swaying palm trees on the pristine 1.5 km beach. Dive into the clear waters for snorkeling adventures, enjoy exciting water sports, or simply soak in the untouched natural beauty.",
    "After an active day, treat yourself to rejuvenating natural treatments at the Seven Colours Wellness Lounge. As the sun sets, dine at the beachfront L'Horizon Restaurant, with gentle ocean breezes as your company.",
    "Its all-inclusive formula is perfect for easy-going, poolside or vitamin-sea, sun-filled days as well as fun-filled water sports—each family member will find their ideal way to spend the day.",
  ],
  highlights: [
    "Boutique 3-star resort on one of Mauritius' most beautiful east-coast lagoons",
    "Seaside pleasures: kitesurf, kayaks, stand-up paddle, pedal boats, and more",
    "All-inclusive packages for fuss-free holidays",
    "Horizon restaurant: fine dining with your toes in the sand",
    "Seven Colours Wellness Lounge for natural treatments",
    "Evenings at L'Horizon with ocean breezes",
  ],
  tips: [
    "East-coast mornings are ideal for calm lagoon swims and snorkeling—plan water sports earlier when winds are lighter.",
    "Ask about lobster nights at Horizon for a beachfront seafood dinner.",
    "If you kite, Palmar is a prized spot—coordinate with the boat house for conditions and safety.",
    "The all-inclusive formula suits families who want meals, drinks, and activities sorted in one plan.",
  ],
  images: [
    "/veranda/palmar-beach/gallery-01.jpg",
    "/veranda/palmar-beach/gallery-02.jpg",
    "/veranda/palmar-beach/gallery-03.jpg",
    "/veranda/palmar-beach/gallery-04.jpg",
    "/veranda/palmar-beach/gallery-05.jpg",
    "/veranda/palmar-beach/gallery-06.jpg",
  ],
  categories: ["all", "sea"],
  pricing: [
    {
      name: "Hotel stay",
      price: 0,
      description: "See official site for rates, offers, and all-inclusive packages",
    },
  ],
  duration: "Stay",
  location: "East coast of Mauritius (Palmar area)",
  bestTime: "Year-round; east coast tends to be breezier in summer months",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Reef-safe sunscreen", "Camera", "Light resort wear"],
  bookingUrl: "https://veranda-resorts.com/en/mauritius-hotel-veranda-palmar-beach",
  heroImage: "/veranda/palmar-beach/hero.jpg",
};

const PAGE_6: PartnerActivity = {
  slug: "veranda-tamarin",
  name: "Veranda Tamarin Hotel & Spa",
  region: "West Coast",
  coordinates: [-20.3256, 57.3664],
  tagline: "Witness the glory of the Wild West",
  description: [
    "Ideally located right across Tamarin Bay, this island life-inspired boutique hotel blends Bohemian and Creole styles, capturing the essence of its iconic location for the surf and paddleboard communities.",
    "Veranda Tamarin offers a warm and comfortable haven for travelers seeking adventure and immersive experiences in nature. Nestled in a charming and vibrant setting, the hotel boasts stunning views of Tamarin Bay, a favorite weekend spot for Mauritians—experience life to the rhythm of the bay's vibrant energy.",
  ],
  highlights: [
    "Bohemian-meets-Creole boutique hotel overlooking Tamarin Bay",
    "Iconic surf spot with legendary wave Cap Dal—initiation sessions available",
    "Crazy Fish beach restaurant: à la carte lunch and dinner with locals and guests",
    "Explorer programme: culture, discovery, sports, and adrenaline",
    "Sunset vibes on the west coast—music and bonfires by the beach",
    "Timomo Kids Club (ages 3–11) with paddling pool and garden play area",
  ],
  tips: [
    "Join Tuesday “tir traka” for live music and the hotel’s cleansing-fire ritual.",
    "Sunset Vibes happens regularly—arrive early for a good spot by the bonfire.",
    "Pair Tamarin with west-coast outings: dolphins, Black River Gorges, or Le Morne.",
    "Try the rooftop rum tasting for panorama views over the bay.",
  ],
  images: [
    "/veranda/tamarin/gallery-01.jpg",
    "/veranda/tamarin/gallery-02.jpg",
    "/veranda/tamarin/gallery-03.jpg",
    "/veranda/tamarin/gallery-04.jpg",
    "/veranda/tamarin/gallery-05.jpg",
    "/veranda/tamarin/gallery-06.jpg",
  ],
  categories: ["all", "sea"],
  pricing: [
    { name: "Hotel stay", price: 0, description: "See official site for rates and spa offers" },
  ],
  duration: "Stay",
  location: "Tamarin Bay, western Mauritius",
  bestTime: "Year-round; surf and wind conditions vary by season",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Sunscreen", "Camera", "Casual evening wear for live music"],
  bookingUrl: "https://veranda-resorts.com/en/mauritius-hotel-tamarin",
  heroImage: "/veranda/tamarin/hero.jpg",
};

const PAGE_7: PartnerActivity = {
  slug: "veranda-grand-baie",
  name: "Veranda Grand Baie",
  region: "North",
  coordinates: [-20.0099, 57.5825],
  tagline: "A tropical oasis at the heart of Grand Baie",
  description: [
    "Escape to Veranda Grand Baie for a blissful retreat where the Indian Ocean's turquoise waters meet Grand Baie's vibrant energy. Enjoy tropical beauty and friendly service with the peaceful soundtrack of waves and palm trees.",
    "This 4-star, all-inclusive hotel offers comfortable rooms with thoughtful attention to detail. From poolside lounging and spa indulgence to thrilling water adventures, you can balance relaxation with exploration—Grand Baie's markets and nightlife are moments away.",
  ],
  highlights: [
    "4-star all-inclusive resort at the heart of lively Grand Baie",
    "Beach bar and 25 m infinity pool overlooking the lagoon",
    "Catamaran cruises to discover the northern islands",
    "Local cuisine spotlighting the island’s best ingredients",
    "Seven Colours Spa with colour therapy and natural products",
    "Accessible stay options designed for guests with reduced mobility",
  ],
  tips: [
    "Reserve catamaran outings early during peak weeks.",
    "Golden hour at the beach bar is perfect for lagoon views.",
    "Explore the village on foot for restaurants, music, and boutique shopping.",
    "Ask about the Mauritian Corner family-style dining experience.",
  ],
  images: [
    "/veranda/grand-baie/gallery-01.jpg",
    "/veranda/grand-baie/gallery-02.jpg",
    "/veranda/grand-baie/gallery-03.jpg",
    "/veranda/grand-baie/gallery-04.jpg",
    "/veranda/grand-baie/gallery-05.jpg",
    "/veranda/grand-baie/gallery-06.jpg",
  ],
  categories: ["all", "sea"],
  pricing: [
    { name: "Hotel stay", price: 0, description: "See official site for rates and all-inclusive packages" },
  ],
  duration: "Stay",
  location: "Grand Baie, northern Mauritius",
  bestTime: "Year-round",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Sunscreen", "Camera", "Light clothing for evenings out"],
  bookingUrl: "https://veranda-resorts.com/en/mauritius-hotel-veranda-grand-baie",
  heroImage: "/veranda/grand-baie/hero.jpg",
};

const PAGE_8: PartnerActivity = {
  slug: "veranda-paul-et-virginie",
  name: "Veranda Paul & Virginie",
  region: "North East",
  coordinates: [-20.008, 57.657],
  tagline: "Where romance dwells in every corner",
  description: [
    "Head to the northeast and the charming fishing village of Grand Gaube—Veranda Paul & Virginie awaits with breathtaking views and an authentic immersion into the islander way of life.",
    "As an adults-only retreat, the hotel is an intimate sanctuary for couples seeking tranquility, with distinctive experiences to explore the north.",
    "Slow down in a quaint village where time seems to stand still, soak up the Grand Gaube lagoon views, and reconnect—sun, warmth, and Mauritian hospitality set the tone.",
  ],
  highlights: [
    "Adults-only boutique hotel on the north coast",
    "Couples-focused atmosphere with serene spaces",
    "Sea-facing rooms oriented toward Grand Gaube’s lagoon and northern islets",
    "Le Saint Géran Restaurant overlooking the ocean",
    "Romantic experiences: pirogue lagoon outings, lobster dinners, breakfast in bed until 15:00",
    "Named after Bernardin de Saint Pierre’s novel—memorable weddings and celebrations",
  ],
  tips: [
    "Book Monday’s open-kitchen night if you love interactive dining.",
    "Plan a sunset pirogue ride for a quiet end to the day.",
    "Pair your stay with exploration of northern islets like Coin de Mire.",
    "Sleep in—breakfast in bed is served until mid-afternoon.",
  ],
  images: [
    "/veranda/paul-et-virginie/gallery-01.jpg",
    "/veranda/paul-et-virginie/gallery-02.jpg",
    "/veranda/paul-et-virginie/gallery-03.jpg",
    "/veranda/paul-et-virginie/gallery-04.jpg",
    "/veranda/paul-et-virginie/gallery-05.jpg",
    "/veranda/paul-et-virginie/gallery-06.jpg",
  ],
  categories: ["all", "sea"],
  pricing: [
    { name: "Hotel stay", price: 0, description: "See official site for rates and romantic packages" },
  ],
  duration: "Stay",
  location: "Grand Gaube, northern Mauritius",
  bestTime: "Year-round",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Sunscreen", "Camera", "Smart-casual attire for dining"],
  bookingUrl: "https://veranda-resorts.com/en/mauritius-hotel-veranda-paul-et-virginie",
  heroImage: "/veranda/paul-et-virginie/hero.jpg",
};

const PAGE_9: PartnerActivity = {
  slug: "veranda-pointe-aux-biches",
  name: "Veranda Pointe aux Biches",
  region: "North West",
  coordinates: [-20.035, 57.545],
  tagline: "Finally barefoot!",
  description: [
    "Experience barefoot bliss at Veranda Pointe aux Biches, a 4-star boutique hotel nestled between Pointe aux Piments and Trou aux Biches.",
    "Prime beachfront keeps the sea steps away, while the relaxed “barefoot” concept includes Sandy Lane—an adults-only wing with its own pool, bar, and beach for quieter moments.",
    "Enjoy lagoon-facing wellness at Seven Colours, family-friendly spaces including Timomo Kids Club, and easy access to Trou aux Biches with a complimentary shuttle.",
  ],
  highlights: [
    "Barefoot boutique resort between Pointe aux Piments and Trou aux Biches",
    "Sandy Lane adults-only wing with private pool, bar, and beach",
    "Family rooms with adjoining children’s bunk room",
    "Timomo Kids Club (ages 3–11) with private pool",
    "Spa relaxation in beach treatment booths overlooking the lagoon",
    "Guided village bike tours and traditional pirogue fishing experiences",
  ],
  tips: [
    "Use the free shuttle to explore Trou aux Biches beach and local life.",
    "Try “Nou Snack” for daily Mauritian street-food favourites.",
    "If you want calm, request Sandy Lane or adults-only areas.",
    "Book spa beach booths ahead during busy periods.",
  ],
  images: [
    "/veranda/pointe-aux-biches/gallery-01.jpg",
    "/veranda/pointe-aux-biches/gallery-02.jpg",
    "/veranda/pointe-aux-biches/gallery-03.jpg",
    "/veranda/pointe-aux-biches/gallery-04.jpg",
    "/veranda/pointe-aux-biches/gallery-05.jpg",
    "/veranda/pointe-aux-biches/gallery-06.jpg",
  ],
  categories: ["all", "sea"],
  pricing: [
    { name: "Hotel stay", price: 0, description: "See official site for rates and family offers" },
  ],
  duration: "Stay",
  location: "Pointe aux Piments / Trou aux Biches, northern Mauritius",
  bestTime: "Year-round",
  difficulty: "Easy",
  whatToBring: ["Swimwear", "Sunscreen", "Camera", "Sandals for beach dining"],
  bookingUrl: "https://veranda-resorts.com/en/mauritius-hotel-veranda-pointe-aux-biches",
  heroImage: "/veranda/pointe-aux-biches/hero.jpg",
};

export const PARTNER_PAGE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export type PartnerPageId = (typeof PARTNER_PAGE_IDS)[number];

const PAGES: Record<PartnerPageId, PartnerActivity> = {
  1: PAGE_1,
  2: PAGE_2,
  3: PAGE_3,
  4: PAGE_4,
  5: PAGE_5,
  6: PAGE_6,
  7: PAGE_7,
  8: PAGE_8,
  9: PAGE_9,
};

export function getPartnerPageData(pageId: PartnerPageId): PartnerActivity {
  return PAGES[pageId];
}
