export interface LivingProperty {
  id: string;
  title: string;
  category: "studio" | "one-bedroom" | "two-bedroom" | "villas" | "monthly";
  location: string;
  price: number;
  isMonthly: boolean;
  image: string;
  rating: number;
  reviewsCount: number;
  description: string;
  amenities: string[];
  reviews: {
    author: string;
    date: string;
    rating: number;
    comment: string;
  }[];
}

export const livingData: LivingProperty[] = [
  {
    id: "alabaster-studio",
    title: "The Alabaster Studio",
    category: "studio",
    location: "Cantonments, Accra",
    price: 120,
    isMonthly: false,
    image: "/apartment_airport_city.png",
    rating: 4.9,
    reviewsCount: 18,
    description: "Sleek, minimalist open-concept studio in Cantonments. Features a fully integrated Bosch kitchen, designer bath, high-speed fiber connectivity, and access to a shared rooftop infinity pool and resident fitness lounge.",
    amenities: ["Wi-Fi", "Kitchen", "Rooftop Pool", "Gym", "Air Conditioning", "Free Parking", "Smart TV"],
    reviews: [
      { author: "Sarah Jenkins", date: "June 2026", rating: 5, comment: "Absolutely stunning studio. The finishes are very high end and the location in Cantonments is perfect and safe." },
      { author: "Kwame Boateng", date: "May 2026", rating: 4.8, comment: "Very clean and modern. The internet was super fast for work and the roof pool views are amazing." }
    ]
  },
  {
    id: "skyline-suite",
    title: "Skyline Corporate Suite",
    category: "one-bedroom",
    location: "Airport City, Accra",
    price: 180,
    isMonthly: false,
    image: "/apartment_airport_city.png",
    rating: 4.8,
    reviewsCount: 24,
    description: "An elegant corporate executive suite situated in the premium district of Airport City. Flooded with natural light through full-height window facades, featuring a spacious master suite, walk-in closet, and premium design features.",
    amenities: ["Wi-Fi", "Kitchen", "24/7 Security", "Dryer", "Air Conditioning", "Gym", "Concierge desk"],
    reviews: [
      { author: "Michael O'Neill", date: "July 2026", rating: 5, comment: "Perfect for business trips. Right in Airport City, walk to restaurants, extremely comfortable bed and quiet." }
    ]
  },
  {
    id: "gallery-two-bedroom",
    title: "The Gallery Two-Bedroom Oasis",
    category: "two-bedroom",
    location: "East Legon, Accra",
    price: 260,
    isMonthly: false,
    image: "/villa_cantonments.png",
    rating: 4.95,
    reviewsCount: 32,
    description: "A gorgeous, spacious 2-bedroom residence exhibiting curated West African artwork. Includes dual master suites, private wrap-around terrace garden, and a fully loaded entertainment lounge.",
    amenities: ["Wi-Fi", "Kitchen", "Private Terrace", "Pool", "Smart TV", "Washing Machine", "Netflix"],
    reviews: [
      { author: "Amina Diallo", date: "June 2026", rating: 5, comment: "Beautiful art pieces throughout the house! Feels like a designer boutique hotel. Strongly recommend." }
    ]
  },
  {
    id: "polo-club-villa",
    title: "Villas at Polo Club",
    category: "villas",
    location: "Cantonments, Accra",
    price: 650,
    isMonthly: false,
    image: "/villa_cantonments.png",
    rating: 5.0,
    reviewsCount: 8,
    description: "Exquisite 4-bedroom luxury villa overlooking the polo fields. High-end privacy, dedicated pool, optional private butler, private chef, and custom premium transport solutions.",
    amenities: ["Wi-Fi", "Full Kitchen", "Private Pool", "Private Butler", "Polo Field Views", "Staffed Security", "Luxury Linen"],
    reviews: [
      { author: "David Vance", date: "April 2026", rating: 5, comment: "First class service. The butler was fantastic, the chef prepared amazing local dishes, and the villa itself is spectacular." }
    ]
  },
  {
    id: "ridge-monthly-sanctuary",
    title: "Ridge Monthly Sanctuary",
    category: "monthly",
    location: "Ridge, Accra",
    price: 3200,
    isMonthly: true,
    image: "/apartment_airport_city.png",
    rating: 4.7,
    reviewsCount: 15,
    description: "Long-term stays optimized for digital nomads, diplomats, and business relocation. Quiet workspaces, backup power, water filtration, and full weekly cleaning services.",
    amenities: ["High-speed Wi-Fi", "Kitchen", "Power Backup", "Dedicated Workspace", "Laundry Service", "Weekly Cleaning", "Secure Complex"],
    reviews: [
      { author: "Elena Rostova", date: "March 2026", rating: 5, comment: "Lived here for two months while consulting. The power backup is 100% reliable, workspace is comfortable, and staff are very nice." }
    ]
  }
];
