"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { insightsData } from "@/data/insights";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, BookOpen, Calculator, Search } from "lucide-react";

const categories = [
  { id: "all", name: "All Articles" },
  { id: "investments", name: "Investments" },
  { id: "reports", name: "Market Reports" },
  { id: "research", name: "Research" },
  { id: "guides", name: "Guides" },
  { id: "photography", name: "Photography & Media" },
];

export default function InsightsPage() {
  const [activeCat, setActiveCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // ROI Calculator States
  const [price, setPrice] = useState(350000);
  const [rent, setRent] = useState(3000);
  const [occupancy, setOccupancy] = useState(80);
  const [expensesPct, setExpensesPct] = useState(15); // management, utilities
  
  // Calculate derived values during render
  const grossAnnual = rent * 12 * (occupancy / 100);
  const netAnnual = grossAnnual * (1 - expensesPct / 100);
  const yieldValue = price > 0 ? (netAnnual / price) * 100 : 0;
  const yieldPct = Number.isNaN(yieldValue) ? 0 : yieldValue;

  // Apply filters to posts dynamically
  let filteredPosts = insightsData;
  if (activeCat !== "all") {
    filteredPosts = filteredPosts.filter((p) => p.category === activeCat);
  }
  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (p) => 
        p.title.toLowerCase().includes(q) || 
        p.excerpt.toLowerCase().includes(q) || 
        p.content.toLowerCase().includes(q)
    );
  }

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Insights List (8 Columns) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Header */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a981] font-semibold block">Editorial Intelligence</span>
              <h1 className="text-4xl md:text-5xl font-serif text-zinc-900 dark:text-white tracking-tight">Become the Authority</h1>
              <p className="text-zinc-650 dark:text-zinc-400 text-sm font-light leading-relaxed max-w-xl">
                Weekly articles, detailed market research, capital growth statistics, and property guide reviews curated by local advisors.
              </p>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-y border-zinc-200 dark:border-zinc-800/40 py-6">
              {/* Category selector */}
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                {categories.slice(0, 4).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCat(cat.id)}
                    className={`px-3 py-1.5 rounded text-[11px] uppercase tracking-wider font-semibold transition-colors ${
                      activeCat === cat.id 
                        ? "bg-[#c5a981] text-zinc-950" 
                        : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-250 shadow-sm"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-3 py-2 pl-9 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981]"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-450" />
              </div>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    key={post.slug}
                    className="glass-card rounded-lg overflow-hidden flex flex-col justify-between min-h-[360px] h-auto group"
                  >
                    <div>
                      {/* Image cover */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/60">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 dark:bg-zinc-900/90 text-[#c5a981] border border-[#c5a981]/30 dark:border-zinc-800/40 rounded px-2.5 py-1 text-[9px] uppercase font-bold tracking-widest backdrop-blur-md">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="p-5 space-y-2.5">
                        <div className="flex justify-between items-center text-[10px] text-zinc-550 dark:text-zinc-500 font-medium">
                          <span>{post.date}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="text-lg font-serif text-zinc-900 dark:text-white group-hover:text-[#c5a981] transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-zinc-200 dark:border-zinc-800/40 mt-auto">
                      <Link
                        href={`/insights/${post.slug}`}
                        className="flex items-center gap-1 text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-widest font-semibold hover:text-[#c5a981] transition-colors"
                      >
                        Read Post <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-20 bg-white dark:bg-[#121212] rounded-3xl border border-zinc-200 dark:border-zinc-800/50 shadow-sm transition-colors">
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-light">No articles match your criteria.</p>
              </div>
            )}

          </div>

          {/* RIGHT: Embedded Yield Calculator (4 Columns) */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
            
            {/* CALCULATOR INTERACTIVE */}
            <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors duration-300">
              <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800/60 pb-3">
                <Calculator className="h-5 w-5 text-[#c5a981]" />
                <h3 className="text-zinc-900 dark:text-white font-serif text-lg">Yield & ROI Calculator</h3>
              </div>
              <p className="text-xs text-zinc-655 dark:text-zinc-450 font-light">
                Calculate property investment potentials dynamically. Set purchase parameters to calculate yield return.
              </p>

              <div className="space-y-4">
                {/* Price input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-medium">Purchase Price ($)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981]"
                  />
                </div>

                {/* Monthly Rent slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-light">
                    <span className="text-zinc-500 dark:text-zinc-450">Monthly Rent</span>
                    <span className="text-zinc-900 dark:text-zinc-200 font-semibold">${rent.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="10000"
                    step="250"
                    value={rent}
                    onChange={(e) => setRent(Number(e.target.value))}
                    className="w-full accent-[#c5a981] bg-zinc-200 dark:bg-zinc-800 h-1 rounded"
                  />
                </div>

                {/* Occupancy slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-light">
                    <span className="text-zinc-500 dark:text-zinc-455">Occupancy Level</span>
                    <span className="text-zinc-900 dark:text-zinc-200 font-semibold">{occupancy}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="5"
                    value={occupancy}
                    onChange={(e) => setOccupancy(Number(e.target.value))}
                    className="w-full accent-[#c5a981] bg-zinc-200 dark:bg-zinc-800 h-1 rounded"
                  />
                </div>

                {/* Expense slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-light">
                    <span className="text-zinc-500 dark:text-zinc-455">Expense Ratio</span>
                    <span className="text-zinc-900 dark:text-zinc-200 font-semibold">{expensesPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={expensesPct}
                    onChange={(e) => setExpensesPct(Number(e.target.value))}
                    className="w-full accent-[#c5a981] bg-zinc-200 dark:bg-zinc-800 h-1 rounded"
                  />
                </div>
              </div>

              {/* Output parameters */}
              <div className="border-t border-zinc-200 dark:border-zinc-800/60 pt-4 space-y-3.5">
                <div className="flex justify-between text-xs font-light">
                  <span className="text-zinc-500 dark:text-zinc-450">Gross Annual Income</span>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold">${Math.round(grossAnnual).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs font-light">
                  <span className="text-zinc-500 dark:text-zinc-455">Net Annual Cashflow</span>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold">${Math.round(netAnnual).toLocaleString()}</span>
                </div>
                
                <div className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/50 rounded p-4 text-center space-y-1">
                  <span className="text-zinc-500 dark:text-zinc-450 text-[10px] uppercase tracking-widest font-light block">Net Capital Yield</span>
                  <span className="block text-3xl font-serif text-[#c5a981] font-semibold">
                    {yieldPct.toFixed(2)}%
                  </span>
                  <span className="block text-[9px] text-zinc-550 dark:text-zinc-500 font-light">
                    As compared to international 3.5% averages
                  </span>
                </div>
              </div>
            </div>

            {/* Newsletter Promo */}
            <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 text-center space-y-4 shadow-sm transition-colors duration-300">
              <BookOpen className="h-6 w-6 text-[#c5a981] mx-auto opacity-70" />
              <h4 className="text-zinc-900 dark:text-white font-serif text-sm font-semibold uppercase tracking-wider">Weekly PDF Reports</h4>
              <p className="text-zinc-650 dark:text-zinc-400 text-[11px] font-light leading-relaxed">
                Receive detailed spreadsheets containing Cantonments lot valuations and ROI trends straight to your inbox.
              </p>
              <Link 
                href="/contact"
                className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-[#c5a981] dark:hover:text-[#c5a981] rounded text-[10px] uppercase font-semibold tracking-widest block transition-colors bg-white dark:bg-zinc-900 shadow-sm"
              >
                Join Investor List
              </Link>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
