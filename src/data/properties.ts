export interface Property {
  id: string;
  title: string;
  type: "buy" | "rent" | "commercial" | "off-plan" | "luxury" | "investment";
  location: string;
  price: number;
  isMonthly: boolean;
  beds?: number;
  baths?: number;
  area: number; // in sqm
  image: string;
  gallery: string[];
  videoUrl: string;
  virtualTourUrl: string;
  floorPlanUrl: string;
  roiEstimate?: number; // percentage
  rentalEstimate?: number; // USD per month
  features: string[];
  description: string;
  completionDate?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const propertiesData: Property[] = [
  {
    id: "gold-horizon-villa",
    title: "The Gold Horizon Villa",
    type: "luxury",
    location: "Cantonments, Accra",
    price: 1250000,
    isMonthly: false,
    beds: 5,
    baths: 6,
    area: 620,
    image: "/villa_cantonments.png",
    gallery: [
      "/villa_cantonments.png",
      "/apartment_airport_city.png",
      "/villa_cantonments.png",
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-42261-large.mp4",
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktourid1",
    floorPlanUrl: "/floorplan_placeholder.png",
    roiEstimate: 8.5,
    rentalEstimate: 8000,
    features: [
      "Private Swimming Pool",
      "Rooftop Terrace & Bar",
      "24/7 Smart Security Systems",
      "Fully Furnished Smart Home",
      "Automated Double Garage",
      "Staff Quarters",
    ],
    description:
      "Nestled in the prestigious Cantonments neighborhood, The Gold Horizon Villa is an architectural masterpiece embodying modern luxury. Featuring double-height ceilings, a private infinity pool, a professional kitchen equipped with premium appliances, and a breathtaking rooftop deck overlooking the lush gardens of Accra's diplomatic zone. Designed for those who value privacy, elegance, and lifestyle.",
    coordinates: { lat: 5.5804, lng: -0.1702 },
  },
  {
    id: "prestige-heights-penthouse",
    title: "Prestige Heights Penthouse",
    type: "investment",
    location: "Airport City, Accra",
    price: 720000,
    isMonthly: false,
    beds: 3,
    baths: 3.5,
    area: 340,
    image: "/apartment_airport_city.png",
    gallery: [
      "/apartment_airport_city.png",
      "/villa_cantonments.png",
      "/apartment_airport_city.png",
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-luxury-home-interior-42264-large.mp4",
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktourid2",
    floorPlanUrl: "/floorplan_placeholder.png",
    roiEstimate: 11.2,
    rentalEstimate: 5500,
    features: [
      "Panoramic Skyline Views",
      "Fully Equipped Resident Gym",
      "Rooftop Infinity Pool",
      "24-hour Concierge & Valet",
      "High-speed Private Elevator",
      "Backup Power & Water Systems",
    ],
    description:
      "A stunning sky residence in the heart of Accra's most connected business hub. This double-height penthouse is characterized by sleek floor-to-ceiling glass paneling, customized Italian marble bathrooms, custom millwork, and private balcony terraces that command premium views of the city skyline. It represents one of Accra's most lucrative investment assets with double-digit yield potential.",
    coordinates: { lat: 5.6033, lng: -0.1738 },
  },
  {
    id: "meridian-ridge-office",
    title: "The Meridian Commercial Suites",
    type: "commercial",
    location: "Ridge, Accra",
    price: 240000,
    isMonthly: true, // rent
    area: 1200,
    image: "/villa_cantonments.png",
    gallery: [
      "/villa_cantonments.png",
      "/apartment_airport_city.png",
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-office-spaces-with-desks-and-chairs-41634-large.mp4",
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktourid3",
    floorPlanUrl: "/floorplan_placeholder.png",
    roiEstimate: 12.5,
    rentalEstimate: 20000,
    features: [
      "Premium A-Grade Specifications",
      "Underground Parking (40 bays)",
      "Solar Power Hybrid System",
      "Fiber-Optic Connectivity",
      "Dedicated Server Rooms",
      "Fire Suppression Systems",
    ],
    description:
      "Exquisite Grade-A commercial office suites in Ridge, Accra's central financial district. This highly flexible space offers open-plan floorplates, premium executive boardrooms, state-of-the-art climate control, and superior security infrastructure. Designed for multinational corporations, foreign missions, and high-growth advisory firms.",
    coordinates: { lat: 5.5682, lng: -0.1982 },
  },
  {
    id: "signature-oasis-residence",
    title: "Signature Oasis Apartment",
    type: "rent",
    location: "Labone, Accra",
    price: 4500,
    isMonthly: true,
    beds: 2,
    baths: 2.5,
    area: 180,
    image: "/apartment_airport_city.png",
    gallery: [
      "/apartment_airport_city.png",
      "/villa_cantonments.png",
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-green-plants-and-brick-wall-42263-large.mp4",
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktourid4",
    floorPlanUrl: "/floorplan_placeholder.png",
    features: [
      "Fully Integrated Kitchen",
      "Private Covered Balcony",
      "Landscaped Central Courtyard",
      "Underfloor Bathroom Heating",
      "Communal Club House & Pool",
      "Secure Access Keycard Entry",
    ],
    description:
      "Located in the trendy and upscale enclave of Labone, this 2-bedroom executive apartment offers a perfect sanctuary. Boasting European fittings, custom furniture, double glazing for maximum noise reduction, and a spacious living area that transitions into a leafy balcony. Within walking distance of Accra's finest restaurants, boutiques, and cafes.",
    coordinates: { lat: 5.5724, lng: -0.1652 },
  },
  {
    id: "sapphire-pavilion-residences",
    title: "The Sapphire Pavilion (Off-Plan)",
    type: "off-plan",
    location: "East Legon, Accra",
    price: 480000,
    isMonthly: false,
    beds: 4,
    baths: 4.5,
    area: 450,
    image: "/villa_cantonments.png",
    gallery: [
      "/villa_cantonments.png",
      "/apartment_airport_city.png",
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-42261-large.mp4",
    virtualTourUrl: "https://my.matterport.com/show/?m=mocktourid5",
    floorPlanUrl: "/floorplan_placeholder.png",
    roiEstimate: 14.2,
    rentalEstimate: 4200,
    features: [
      "Custom Interior Configurations",
      "Pre-construction Special Pricing",
      "Private Home Cinema Lounge",
      "Lush Rooftop Garden",
      "Integrated Smart Appliance Pack",
      "Flexible Development Payment Plan",
    ],
    description:
      "Presenting a premier off-plan development in East Legon. The Sapphire Pavilion introduces organic contemporary architecture combining rammed earth textures, black steel framing, and lush vertical greenery. Buyers can select interior layout variations and bespoke styling packages. Expected completion Q4 2027, yielding high capital appreciation.",
    completionDate: "Q4 2027",
    coordinates: { lat: 5.6322, lng: -0.1554 },
  },
];
