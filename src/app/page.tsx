"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { insightsData } from "@/data/insights";

export default function Home() {
  const featuredInsights = insightsData.slice(0, 3);

  // Statistics data based on brand requirements
  const statsList = [
    { label: "Properties Marketed", value: "180+" },
    { label: "Views Generated", value: "12M+" },
    { label: "Bookings", value: "5,200+" },
    { label: "Media Reach", value: "24M+" },
    { label: "Occupancy Rate", value: "85%" },
    { label: "Sales Value Broker", value: "$45M+" },
    { label: "Average Airbnb Occupancy", value: "82%" },
    { label: "Average Nightly Rate", value: "$160" },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-grow min-h-screen bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
          {/* Background image & gradient overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/villa_cantonments.png" 
              alt="Bijou Luxury Villa"
              fill
              priority
              className="object-cover object-center scale-105 filter brightness-[0.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#eff2f19f] dark:from-[#0A0A0A] via-[#122221]/10 dark:via-[#0A0A0A]/20 to-[#122221]/25 dark:to-[#0A0A0A]/35 transition-colors duration-300" />
          </div>

          <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#c5a981] font-bold">
                Luxury Real Estate & Hospitality
              </span>
              <h1 className="text-4xl sm:text-6xl font-serif font-semibold leading-[1.1] tracking-tight text-white dark:text-zinc-100">
                Africa’s Next Generation <br className="hidden sm:inline" /> Real Estate Company
              </h1>
              <p className="text-zinc-300 dark:text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
                We help people discover, market, buy, rent and experience exceptional properties across Ghana.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link 
                href="/properties"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#122221] hover:bg-[#c5a981] hover:text-[#122221] font-semibold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm flex items-center justify-center gap-2 group"
              >
                View Properties
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                href="/living"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#c5a981] text-zinc-950 hover:bg-[#B3966E] font-semibold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
              >
                Stay with Bijou Living
              </Link>
              <Link 
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 border border-white/30 bg-white/5 hover:bg-white/15 text-white font-semibold text-xs uppercase tracking-widest rounded-full transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2"
              >
                Work With Us
              </Link>
            </motion.div>
          </div>
        </section>

        {/* THREE PILLARS SECTION */}
        <section className="py-24 px-6 max-w-7xl mx-auto -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1: Bijou Properties */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 0.99, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-3xl shadow-sm flex flex-col justify-between min-h-[340px] h-auto group hover:border-[#c5a981]/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#c5a981] block">Buy. Sell. Invest.</span>
                  <h3 className="text-2xl font-serif font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[#c5a981] transition-colors">Bijou Properties</h3>
                  <div className="w-12 h-[1px] bg-[#c5a981]/40 pt-1 border-b border-[#c5a981]/20" />
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed pt-2">
                    Residential sales, investment advisory, property sourcing, developer partnerships.
                  </p>
                </div>
              </div>
              <Link 
                href="/properties"
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#c5a981] hover:text-[#B3966E] transition-colors pt-4 group"
              >
                Browse Listings
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Pillar 2: Bijou Living */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 0.99, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass p-8 rounded-3xl shadow-sm flex flex-col justify-between min-h-[340px] h-auto group hover:border-[#c5a981]/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#c5a981] block">Short-term stays.</span>
                  <h3 className="text-2xl font-serif font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[#c5a981] transition-colors">Bijou Living</h3>
                  <div className="w-12 h-[1px] bg-[#c5a981]/40 pt-1 border-b border-[#c5a981]/20" />
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed pt-2">
                    Professionally managed apartments and homes for business travelers, tourists and digital nomads.
                  </p>
                </div>
              </div>
              <Link 
                href="/living"
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#c5a981] hover:text-[#B3966E] transition-colors pt-4 group"
              >
                Browse Stays
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Pillar 3: Bijou Media */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 0.99, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 rounded-3xl shadow-sm flex flex-col justify-between min-h-[340px] h-auto group hover:border-[#c5a981]/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#c5a981] block">Content that sells real estate.</span>
                  <h3 className="text-2xl font-serif font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[#c5a981] transition-colors">Bijou Media</h3>
                  <div className="w-12 h-[1px] bg-[#c5a981]/40 pt-1 border-b border-[#c5a981]/20" />
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed pt-2">
                    Photography, videography, drone work, social media, branding, launches and marketing campaigns.
                  </p>
                </div>
              </div>
              <Link 
                href="/media"
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#c5a981] hover:text-[#B3966E] transition-colors pt-4 group"
              >
                Explore Services
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

          </div>
        </section>

        {/* ABOUT SECTION (THE STORY) */}
        <section className="py-24 bg-[#E4EBE9]/60 dark:bg-[#0A0A0A] border-y border-zinc-200/40 dark:border-zinc-800/40 px-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-4 space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#c5a981] font-bold">About Us</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
                  Tell the Story
                </h2>
              </div>
              
              <div className="lg:col-span-8">
                <p className="text-xl sm:text-2xl font-serif italic text-zinc-850 dark:text-zinc-200 leading-relaxed max-w-3xl">
                  &ldquo;Bijou exists because real estate is no longer just about buildings. It’s about storytelling, hospitality and investment.&rdquo;
                </p>
              </div>

            </div>

            {/* Core Philosophy Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              
              {/* Philosophy 1 */}
              <div className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 flex flex-col justify-between transition-colors">
                <div className="space-y-3">
                  <span className="text-[#c5a981] text-3xl font-serif font-semibold">01</span>
                  <h4 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">Lifestyle First</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed">
                    People don’t buy apartments. They buy lifestyle. We align our curation to present visual narratives and high-end residential experiences.
                  </p>
                </div>
              </div>

              {/* Philosophy 2 */}
              <div className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 flex flex-col justify-between transition-colors">
                <div className="space-y-3">
                  <span className="text-[#c5a981] text-3xl font-serif font-semibold">02</span>
                  <h4 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">Distribution Focus</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed">
                    Developers don’t just need brokers. They need distribution. We synthesize targeted marketing campaigns and high-end media.
                  </p>
                </div>
              </div>

              {/* Philosophy 3 */}
              <div className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 flex flex-col justify-between transition-colors">
                <div className="space-y-3">
                  <span className="text-[#c5a981] text-3xl font-serif font-semibold">03</span>
                  <h4 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">Trusted Experiences</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed">
                    Travelers don’t just need accommodation. They need trusted experiences. Our hospitality division guarantees high-grade concierge provisions.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WHY WORK WITH BIJOU? (STATISTICS) */}
        <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-[#c5a981] font-bold">Why Work With Bijou?</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
              Validated Market Analytics
            </h2>
            <p className="text-zinc-550 dark:text-zinc-400 text-xs font-light max-w-lg mx-auto">
              Our figures illustrate our transactional dominance and direct distribution capability across Ghana&apos;s primary luxury corridors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statsList.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col items-center text-center justify-center space-y-2 group hover:border-[#c5a981]/30 transition-all duration-300"
              >
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#122221] dark:text-[#c5a981] transition-colors">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold leading-tight max-w-[120px]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* INSIGHTS SECTION */}
        <section className="py-24 bg-white dark:bg-[#0A0A0A] border-t border-zinc-200/50 dark:border-zinc-800/40 px-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#c5a981] font-bold">Insights</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
                  Become the Authority
                </h2>
                <p className="text-zinc-550 dark:text-zinc-400 text-xs font-light">
                  Weekly articles on investment ROI, luxury staging, and structural reviews.
                </p>
              </div>
              <Link 
                href="/insights"
                className="flex items-center gap-1.5 text-xs text-[#c5a981] font-bold uppercase tracking-widest hover:text-[#B3966E] transition-colors border-b border-[#c5a981]/30 pb-1"
              >
                View Weekly Articles
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredInsights.map((post) => (
                <article 
                  key={post.slug}
                  className="bg-[#EFF2F1]/50 dark:bg-[#121212] border border-zinc-200/50 dark:border-zinc-800/40 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between min-h-[380px] h-auto group hover:border-[#c5a981]/30 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/60">
                      <Image 
                        src={post.image} 
                        alt={post.title} 
                        fill
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-white/90 dark:bg-zinc-900/90 text-[#c5a981] border border-[#c5a981]/20 dark:border-zinc-700/30 rounded px-2.5 py-1 text-xs uppercase font-bold tracking-widest backdrop-blur-md">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6 space-y-3">
                      <span className="text-zinc-400 dark:text-zinc-500 text-xs font-medium">{post.date}</span>
                      <h3 className="text-lg font-serif font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[#c5a981] transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-zinc-655 dark:text-zinc-400 text-xs font-light line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-zinc-200/40 dark:border-zinc-800/30">
                    <Link 
                      href={`/insights/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-900 dark:text-zinc-100 uppercase tracking-widest font-semibold hover:text-[#c5a981] dark:hover:text-[#c5a981] transition-colors"
                    >
                      Read Post <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION (DIRECT ACTION CARDS) - Icon Cleanup */}
        <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-[#c5a981] font-bold">Contact</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
              Initiate Your File
            </h2>
            <p className="text-zinc-550 dark:text-zinc-400 text-xs font-light max-w-lg mx-auto">
              Select an action profile to connect directly with a senior partner or local concierge director.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Viewing */}
            <Link 
              href="/contact?tab=viewing"
              className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between min-h-[180px] h-auto hover:border-[#c5a981] dark:hover:border-[#c5a981] transition-all group duration-300"
            >
              <span className="text-sm uppercase tracking-widest font-bold text-zinc-400 dark:text-zinc-500">01</span>
              <div className="space-y-1 pt-4">
                <h4 className="font-serif font-medium text-sm text-zinc-900 dark:text-zinc-100">Schedule Viewing</h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">Arrange property tour</p>
              </div>
            </Link>

            {/* Consultation */}
            <Link 
              href="/contact?tab=consultation"
              className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between min-h-[180px] h-auto hover:border-[#c5a981] dark:hover:border-[#c5a981] transition-all group duration-300"
            >
              <span className="text-sm uppercase tracking-widest font-bold text-zinc-400 dark:text-zinc-500">02</span>
              <div className="space-y-1 pt-4">
                <h4 className="font-serif font-medium text-sm text-zinc-900 dark:text-zinc-100">Book Consultation</h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">Yield and pricing audits</p>
              </div>
            </Link>

            {/* List Property */}
            <Link 
              href="/contact?tab=list-property"
              className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between min-h-[180px] h-auto hover:border-[#c5a981] dark:hover:border-[#c5a981] transition-all group duration-300"
            >
              <span className="text-sm uppercase tracking-widest font-bold text-zinc-400 dark:text-zinc-500">03</span>
              <div className="space-y-1 pt-4">
                <h4 className="font-serif font-medium text-sm text-zinc-900 dark:text-zinc-100">List My Property</h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">Position your luxury unit</p>
              </div>
            </Link>

            {/* Host */}
            <Link 
              href="/contact?tab=host"
              className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between min-h-[180px] h-auto hover:border-[#c5a981] dark:hover:border-[#c5a981] transition-all group duration-300"
            >
              <span className="text-sm uppercase tracking-widest font-bold text-zinc-400 dark:text-zinc-500">04</span>
              <div className="space-y-1 pt-4">
                <h4 className="font-serif font-medium text-sm text-zinc-900 dark:text-zinc-100">Become Airbnb Host</h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">Outsource stays management</p>
              </div>
            </Link>

            {/* Partner */}
            <Link 
              href="/contact?tab=partner"
              className="bg-white dark:bg-[#121212] p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between min-h-[180px] h-auto hover:border-[#c5a981] dark:hover:border-[#c5a981] transition-all group duration-300"
            >
              <span className="text-sm uppercase tracking-widest font-bold text-zinc-400 dark:text-zinc-500">05</span>
              <div className="space-y-1 pt-4">
                <h4 className="font-serif font-medium text-sm text-zinc-900 dark:text-zinc-100">Partner With Us</h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">Joint ventures & marketing</p>
              </div>
            </Link>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
