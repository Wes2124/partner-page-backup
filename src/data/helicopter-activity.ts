/**
 * Helicopter tour activity data — replicated from mauritius-explored for the partner page.
 * Images are loaded from the same Supabase bucket.
 */

export const helicopterActivity = {
  slug: "helicopter-tour",
  name: "Mauritius Helicopter Limited",
  region: "Various",
  coordinates: [-20.16, 57.5] as [number, number],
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
    {
      name: "20-min Northern Tour",
      price: 235,
      description: "Grand Bay, Coin de Mire, Flat Island",
    },
    {
      name: "30-min Coastal Tour",
      price: 490,
      description: "East coast and islands",
    },
    {
      name: "40-min Complete Tour",
      price: 350,
      description: "West, South, underwater waterfall",
    },
    {
      name: "60-min Ultimate Tour",
      price: 495,
      description: "Full island exploration",
    },
  ],
  duration: "20 to 60 minutes flight time",
  location: "Airport, Triolet helipad, or hotel pickup",
  bestTime: "Year-round, clear mornings are best",
  difficulty: "Easy",
  included: [
    "Hotel transfers",
    "Safety briefing",
    "Insurance",
    "Professional pilot",
  ],
  whatToBring: ["Camera", "Sunglasses", "Comfortable clothing"],
  bookingUrl: undefined as string | undefined,
};

export const relatedActivities = [
  {
    slug: "seaplane-le-morne",
    name: "Seaplane Flight at Le Morne",
    tagline: "Take off from the lagoon and fly over the famous underwater waterfall",
    images: ["seaplane-at-le-morne.jpg"],
  },
  {
    slug: "underwater-waterfall",
    name: "Underwater Waterfall Tour",
    tagline:
      "Witness the incredible optical illusion of the underwater waterfall from above",
    images: ["underwater-waterfall-in-mauritius.jpg"],
  },
  {
    slug: "skydiving",
    name: "Skydiving",
    tagline: "Experience the ultimate adrenaline rush over paradise",
    images: ["skydiving-in-mauritius.jpg"],
  },
];
