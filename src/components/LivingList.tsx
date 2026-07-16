"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { livingData } from "@/data/living";
import { Star, ArrowRight, ShieldCheck, Coffee, Wifi, Tv } from "lucide-react";

const categories = [
  { id: "all", name: "All Stays" },
  { id: "studio", name: "Studio" },
  { id: "one-bedroom", name: "One Bedroom" },
  { id: "two-bedroom", name: "Two Bedroom" },
  { id: "villas", name: "Luxury Villas" },
  { id: "monthly", name: "Monthly Stays" },
];

export default function LivingList() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategory = searchParams.get("category") || "all";

  const filteredStays = activeCategory === "all"
    ? livingData
    : livingData.filter((stay) => stay.category === activeCategory);

  const handleCategoryClick = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (catId === "all") {
      params.delete("category");
    } else {
      params.set("category", catId);
    }
    router.push(`/living?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Editorial Header */}
      <div className="space-y-4 mb-16 text-center">
        <div className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#c5a981] font-semibold">
          <ShieldCheck className="h-4.5 w-4.5 text-[#c5a981]" />
          <span>Bijou Living Hospitality</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif text-zinc-900 dark:text-white tracking-tight">
          Sleek Short-Term Stays
        </h1>
        <p className="text-zinc-650 dark:text-zinc-400 text-sm max-w-xl mx-auto font-light leading-relaxed">
          Professionally managed apartments and villas offering five-star hospitality for global nomads, corporate business executives, and luxury travelers in Ghana.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto border-b border-zinc-200 dark:border-zinc-800/40 pb-8 mb-12 w-full">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`relative px-5 py-2.5 rounded text-xs tracking-wider uppercase font-semibold transition-all duration-300 ${
              activeCategory === cat.id
                ? "text-zinc-950 font-bold"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 bg-transparent"
            }`}
          >
            {activeCategory === cat.id && (
              <motion.span
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-[#c5a981] rounded z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Grid List */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredStays.map((stay) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4 }}
              key={stay.id}
              className="glass-card rounded-lg overflow-hidden flex flex-col justify-between group h-full"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/60">
                  <Image
                    src={stay.image}
                    alt={stay.title}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 dark:bg-zinc-900/95 text-[#c5a981] border border-[#c5a981]/20 dark:border-zinc-800/30 rounded px-2.5 py-1 text-xs uppercase font-semibold tracking-widest backdrop-blur-md flex items-center gap-1">
                    <Star className="h-3 w-3 fill-[#c5a981]" />
                    <span>{stay.rating}</span>
                    <span className="text-zinc-550 dark:text-zinc-500 font-normal">({stay.reviewsCount})</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-zinc-500 dark:text-zinc-450 text-xs font-light">{stay.location}</span>
                    <h3 className="text-xl font-serif text-zinc-900 dark:text-white group-hover:text-[#c5a981] transition-colors duration-300">
                      {stay.title}
                    </h3>
                  </div>

                  <p className="text-zinc-650 dark:text-zinc-400 text-xs font-light line-clamp-2 leading-relaxed">
                    {stay.description}
                  </p>

                  {/* Micro Amenities preview */}
                  <div className="flex gap-4 text-xs text-zinc-500 dark:text-zinc-455 font-light border-t border-zinc-200 dark:border-zinc-800/40 pt-4">
                    <div className="flex items-center gap-1">
                      <Wifi className="h-3.5 w-3.5 text-[#c5a981]/70" />
                      <span>Free Wi-Fi</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Coffee className="h-3.5 w-3.5 text-[#c5a981]/70" />
                      <span>Breakfast</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tv className="h-3.5 w-3.5 text-[#c5a981]/70" />
                      <span>Smart TV</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="px-6 pb-6 pt-4 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/40 mt-4 bg-zinc-100/30 dark:bg-zinc-900/10">
                <div className="space-y-0.5">
                  <span className="text-zinc-500 dark:text-zinc-455 text-xs uppercase tracking-wider font-light">Rate</span>
                  <span className="block text-lg font-serif text-zinc-900 dark:text-white font-semibold">
                    ${stay.price} <span className="text-xs text-zinc-500 dark:text-zinc-450 font-normal">/ {stay.isMonthly ? "month" : "night"}</span>
                  </span>
                </div>
                <Link
                  href={`/living/${stay.id}`}
                  className="px-4 py-2 border border-[#c5a981]/30 hover:border-[#c5a981] text-xs uppercase tracking-widest font-semibold text-[#c5a981] hover:text-zinc-955 dark:hover:text-zinc-955 rounded bg-transparent hover:bg-[#c5a981] transition-all duration-300 flex items-center gap-1.5"
                >
                  Book Stay
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
