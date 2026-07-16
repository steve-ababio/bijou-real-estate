"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { insightsData } from "@/data/insights";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  ArrowLeft, Calendar, Clock, Percent, Share2
} from "lucide-react";

export default function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const post = insightsData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Article Embedded ROI Calculator States
  const [price, setPrice] = useState(350000);
  const [rent, setRent] = useState(3200);
  const [occupancy, setOccupancy] = useState(85);
  
  // Calculate derived values during render
  const grossAnnual = rent * 12 * (occupancy / 100);
  const netAnnual = grossAnnual * 0.85; // Less 15% expenses
  const yieldValue = price > 0 ? (netAnnual / price) * 100 : 0;
  const yieldPct = Number.isNaN(yieldValue) ? 0 : yieldValue;

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          
          {/* Back to Blog */}
          <div className="flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-450 uppercase tracking-widest border-b border-zinc-200 dark:border-zinc-800/40 pb-6">
            <Link 
              href="/insights" 
              className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-150 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Insights
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-[#c5a981] font-semibold">{post.category}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-serif text-zinc-900 dark:text-white leading-tight font-medium">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-4 text-xs text-zinc-550 dark:text-zinc-450 font-light pt-2">
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Written by Bijou Research</span>
            </div>
          </div>

          {/* Cover Image */}
          <div className="relative aspect-[21/9] w-full rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800/50 bg-zinc-100 dark:bg-zinc-900/60">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Editorial Content & Embedded Calculator */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-4">
            
            {/* Main Content Column */}
            <div className="md:col-span-8 space-y-6 text-zinc-700 dark:text-zinc-300 font-light leading-relaxed text-sm">
              
              <div 
                className="prose prose-sm max-w-none space-y-6 
                           prose-headings:font-serif prose-headings:text-zinc-900 dark:prose-headings:text-white prose-headings:font-semibold
                           prose-h2:text-2xl prose-h3:text-lg prose-h3:text-[#c5a981]
                           prose-blockquote:italic prose-blockquote:border-l-2 prose-blockquote:border-[#c5a981] prose-blockquote:pl-4 prose-blockquote:text-zinc-650 dark:prose-blockquote:text-zinc-400
                           prose-ul:list-disc prose-ul:pl-5 prose-ul:space-y-2 text-zinc-700 dark:text-zinc-300"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Share Box */}
              <div className="border-t border-zinc-200 dark:border-zinc-800/40 pt-6 flex justify-between items-center text-xs text-zinc-550 dark:text-zinc-450 uppercase tracking-widest font-semibold">
                <span>Share this intelligence</span>
                <button className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                  <Share2 className="h-4 w-4" /> Copy Link
                </button>
              </div>
            </div>

            {/* Embedded Calculator Box (4 Columns) */}
            <div className="md:col-span-4 space-y-6 md:sticky md:top-28">
              
              <div className="glass-card p-5 rounded-lg space-y-5">
                <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800/50 pb-3">
                  <Percent className="h-4.5 w-4.5 text-[#c5a981]" />
                  <h4 className="text-zinc-900 dark:text-white font-serif text-sm font-semibold uppercase tracking-wider">Acquisition Yields</h4>
                </div>

                <div className="space-y-3.5 text-xs text-zinc-700 dark:text-zinc-300">
                  {/* Price input */}
                  <div className="space-y-1">
                    <span className="text-zinc-500 dark:text-zinc-450 text-[10px] uppercase font-semibold">Purchase Price ($)</span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-2.5 py-1.5 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] text-xs"
                    />
                  </div>

                  {/* Monthly Rent */}
                  <div className="space-y-1">
                    <span className="text-zinc-500 dark:text-zinc-455 text-[10px] uppercase font-semibold">Expected Monthly Rent ($)</span>
                    <input
                      type="number"
                      value={rent}
                      onChange={(e) => setRent(Number(e.target.value))}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-2.5 py-1.5 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] text-xs"
                    />
                  </div>

                  {/* Occupancy */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-semibold text-zinc-550 dark:text-zinc-450 uppercase">
                      <span>Occupancy</span>
                      <span className="text-zinc-900 dark:text-zinc-200">{occupancy}%</span>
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
                </div>

                {/* Yield Output */}
                <div className="bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/60 rounded p-3 text-center space-y-1">
                  <span className="text-zinc-550 dark:text-zinc-450 text-[9px] uppercase tracking-widest font-light block">Calculated Net ROI</span>
                  <span className="text-2xl font-serif text-[#c5a981] font-bold block">{yieldPct.toFixed(2)}%</span>
                  <span className="text-[8px] text-zinc-550 dark:text-zinc-500 block">Less 15% maintenance reserves</span>
                </div>
              </div>

              {/* Consultation Ad */}
              <div className="glass-card p-5 rounded-lg text-center space-y-3.5 shadow-sm">
                <h5 className="text-zinc-900 dark:text-white font-serif text-sm">Need local validation?</h5>
                <p className="text-zinc-650 dark:text-zinc-450 text-[10px] leading-relaxed font-light">
                  Our local partners offer feasibility validation studies on Cantonments acquisitions.
                </p>
                <Link
                  href="/contact"
                  className="w-full py-2 bg-[#c5a981] hover:bg-[#c5a981]/90 text-zinc-950 text-[10px] uppercase tracking-widest font-semibold rounded block transition-colors shadow-sm"
                >
                  Schedule Consultation
                </Link>
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
