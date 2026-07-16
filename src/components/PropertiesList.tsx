"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { propertiesData } from "@/data/properties";
import { BedDouble, Bath, Maximize2, Search, ArrowRight, Video, Compass } from "lucide-react";

const filtersList = [
  { id: "all", name: "All Listings" },
  { id: "buy", name: "Buy" },
  { id: "rent", name: "Rent" },
  { id: "investment", name: "Investment" },
  { id: "off-plan", name: "Off-Plan" },
  { id: "luxury", name: "Luxury" },
  { id: "commercial", name: "Commercial" },
];

export default function PropertiesList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const activeFilter = searchParams.get("type") || "all";
  const [searchQuery, setSearchQuery] = useState("");

  let filteredProperties = propertiesData;

  // Apply category filter
  if (activeFilter !== "all") {
    filteredProperties = filteredProperties.filter((p) => {
      if (activeFilter === "buy") {
        return p.isMonthly === false && p.type !== "commercial";
      }
      if (activeFilter === "rent") {
        return p.isMonthly === true && p.type !== "commercial";
      }
      return p.type === activeFilter;
    });
  }

  // Apply search query filter
  if (searchQuery.trim() !== "") {
    const query = searchQuery.toLowerCase();
    filteredProperties = filteredProperties.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.features.some((f) => f.toLowerCase().includes(query))
    );
  }

  const handleFilterClick = (filterId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filterId === "all") {
      params.delete("type");
    } else {
      params.set("type", filterId);
    }
    router.push(`/properties?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Header Title */}
      <div className="space-y-3 mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Find Your Next House
        </h1>
        <p className="text-zinc-550 dark:text-zinc-400 text-xs max-w-xl mx-auto font-light leading-relaxed">
          Browse our highly curated selection of residential, off-plan, and commercial estates using our minimalistic filters.
        </p>
      </div>

      {/* Filters and Search Bar Container */}
      <div className="flex flex-col gap-6 mb-12">
        {/* Search */}
        <div className="relative max-w-md mx-auto w-full">
          <input
            type="text"
            placeholder="Search by area, property type, or features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded-full py-3 pt-3 pl-11 pr-6 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-450" />
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto border-b border-zinc-200/60 dark:border-zinc-800/40 pb-6 w-full">
          {filtersList.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterClick(filter.id)}
              className={`relative px-4 py-2.5 rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? "text-[#E04F5F] font-bold"
                  : "text-zinc-550 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 bg-transparent"
              }`}
            >
              {activeFilter === filter.id && (
                <motion.span
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-[#FCECEF] dark:bg-[#E04F5F]/15 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid listing */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProperties.map((property) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={property.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between h-full group"
            >
              <div>
                {/* Media Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-50 dark:bg-zinc-900/60">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                    <span className="bg-white/95 dark:bg-zinc-900/95 text-[#122221] dark:text-[#F4F7F6] border border-zinc-200/50 dark:border-zinc-800/50 rounded-full px-3 py-1 text-xs uppercase font-bold tracking-widest backdrop-blur-md shadow-sm">
                      {property.type}
                    </span>
                    {property.completionDate && (
                      <span className="bg-[#E1EFE0] dark:bg-[#E1EFE0]/15 text-[#345C33] dark:text-green-400 rounded-full px-3 py-1 text-xs uppercase font-bold tracking-widest">
                        {property.completionDate}
                      </span>
                    )}
                  </div>
                  
                  {/* Icons panel */}
                  <div className="absolute bottom-4 right-4 flex gap-2 z-10">
                    <span className="bg-white/80 dark:bg-zinc-900/80 hover:bg-white dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 p-2 rounded-full backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 transition-colors cursor-pointer" title="Includes virtual tour">
                      <Compass className="h-3.5 w-3.5" />
                    </span>
                    <span className="bg-white/80 dark:bg-zinc-900/80 hover:bg-white dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 p-2 rounded-full backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 transition-colors cursor-pointer" title="Includes video walkthrough">
                      <Video className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-zinc-400 dark:text-zinc-500 text-xs uppercase font-semibold block">{property.location}</span>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-700 dark:group-hover:text-white transition-colors duration-300">
                      {property.title}
                    </h3>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400 text-xs font-light border-y border-zinc-150 dark:border-zinc-800/50 py-3">
                    {property.beds && (
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-[#c5a981]" />
                        <span>{property.beds} Bed{property.beds > 1 ? "s" : ""}</span>
                      </div>
                    )}
                    {property.baths && (
                      <div className="flex items-center gap-1.5">
                        <Bath className="h-4 w-4 text-[#c5a981]" />
                        <span>{property.baths} Bath{property.baths > 1 ? "s" : ""}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="h-4 w-4 text-[#c5a981]" />
                      <span>{property.area} sqm</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {property.features.slice(0, 3).map((feat) => (
                      <span key={feat} className="text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100/50 dark:bg-zinc-800/40 border border-zinc-200/40 dark:border-zinc-800/60 rounded-full px-3 py-0.5 font-medium">
                        {feat}
                      </span>
                    ))}
                    {property.features.length > 3 && (
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100/50 dark:bg-zinc-800/40 border border-zinc-200/40 dark:border-zinc-800/60 rounded-full px-3 py-0.5 font-medium">
                        +{property.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="px-6 pb-6 pt-4 flex items-center justify-between border-t border-zinc-150 dark:border-zinc-800/45 mt-4">
                <div className="space-y-0.5">
                  <span className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider font-semibold block">Price</span>
                  <span className="block text-base font-extrabold text-zinc-900 dark:text-zinc-100">
                    {property.isMonthly 
                      ? `$${property.price.toLocaleString()}/mo` 
                      : `$${property.price.toLocaleString()}`}
                  </span>
                </div>
                <Link
                  href={`/properties/${property.id}`}
                  className="flex items-center gap-1.5 text-xs text-[#E04F5F] font-bold uppercase tracking-widest hover:text-[#C13F4F] transition-colors"
                >
                  View Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProperties.length === 0 && (
        <div className="text-center py-20 bg-white dark:bg-[#121212] rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 shadow-sm transition-colors">
          <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light">No properties match your active filters or search terms.</p>
          <button
            onClick={() => {
              handleFilterClick("all");
              setSearchQuery("");
            }}
            className="mt-4 text-xs uppercase tracking-widest text-[#E04F5F] hover:text-[#C13F4F] font-bold transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
