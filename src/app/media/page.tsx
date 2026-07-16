"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Camera, Video, Compass, Sparkles, 
  MessageSquare, Star, ArrowRight, Share2, Target 
} from "lucide-react";

const services = [
  {
    title: "Real Estate Photography",
    desc: "Architectural and interior photography shot at twilight to highlight premium spatial aesthetics.",
    icon: Camera
  },
  {
    title: "Luxury Video Production",
    desc: "Cinematic, slow-motion walkthrough videos capture the emotional character of high-end estates.",
    icon: Video
  },
  {
    title: "Drone Videography",
    desc: "4K aerial footage illustrating geographical context, scale, and neighboring green corridors.",
    icon: Compass
  },
  {
    title: "Property Launch Campaigns",
    desc: "Immersive launch events, custom invitation designs, and digital campaigns targeting local and expat investors.",
    icon: Sparkles
  },
  {
    title: "Social Media Distribution",
    desc: "Dynamic short-form content (Reels/TikTok) optimized to maximize views and lead generation.",
    icon: Share2
  },
  {
    title: "Developer Branding",
    desc: "Custom brochures, identity systems, and investment booklets for capital raising campaigns.",
    icon: Target
  }
];

const caseStudies = [
  {
    title: "The Cantonments Pavilion Launch",
    role: "Full Media Production & Launch Event",
    result: "85% Sold in 4 Weeks",
    image: "/villa_cantonments.png",
    desc: "We generated custom cinematic walkthrough videos, organized a private invitation-only sunset rooftop event, and managed targeted digital campaigns for high-net-worth Ghanaian diaspora."
  },
  {
    title: "Airport Heights Penthouses",
    role: "Virtual Tours & Social Media Management",
    result: "420+ Qualified Leads Generated",
    image: "/apartment_airport_city.png",
    desc: "Through custom 3D Matterport walkthrough integrations and stylized short-form Instagram Reels, we generated global inquiries, securing leases for corporate expat relocation."
  }
];

const testimonials = [
  {
    quote: "Bijou Media transformed how we present our developments. Their twilight photography and launch strategies sold out our Cantonments project faster than any broker we have worked with.",
    author: "Ernest Bediako",
    role: "CEO, Legacy Development Group"
  },
  {
    quote: "The before-and-after styling and lifestyle photography they produced for our short-term stays in Airport City doubled our booking inquiries and increased our average nightly rate by 30%.",
    author: "Grace Mensah",
    role: "Founder, StayLux Stays"
  }
];

export default function MediaPage() {
  // Before and After Slider Position (0 to 100)
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          
          {/* Header */}
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a981] font-semibold font-sans">Bijou Media Agency</span>
            <h1 className="text-4xl md:text-5xl font-serif text-zinc-900 dark:text-white tracking-tight">
              Content That Sells Real Estate
            </h1>
            <p className="text-zinc-650 dark:text-zinc-400 text-sm font-light leading-relaxed">
              We separate ourselves through visual storytelling. We provide developers, hosts, and investors with high-end digital assets that capture lifestyle and distribute value.
            </p>
          </div>

          {/* BEFORE & AFTER SLIDER (Interactive) */}
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-serif text-zinc-900 dark:text-white">Visual Transformation</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">
                Hover or slide across the image below to compare a raw, unstyled property photo against our professional, color-graded and styled media.
              </p>
            </div>

            <div 
              ref={sliderRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative aspect-[21/9] w-full rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800/80 cursor-ew-resize select-none bg-zinc-100 dark:bg-zinc-900/60 max-w-5xl mx-auto"
            >
              {/* BEFORE IMAGE (Bottom Layer: Grayscale, Dimmed) */}
              <div className="absolute inset-0 grayscale contrast-125 brightness-[0.7]">
                <Image
                  src="/villa_cantonments.png"
                  alt="Raw real estate photo"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/50 text-zinc-900 dark:text-zinc-200 rounded px-2.5 py-1 text-xs uppercase font-bold tracking-widest backdrop-blur-sm">
                  Raw / Unstyled
                </div>
              </div>

              {/* AFTER IMAGE (Top Layer: Full Color, Vibrant. Clipped by state) */}
              <div 
                className="absolute inset-0"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <Image
                  src="/villa_cantonments.png"
                  alt="Styled architectural digest photo"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#c5a981] text-zinc-950 rounded px-2.5 py-1 text-xs uppercase font-bold tracking-widest">
                  Bijou Media Styled & Graded
                </div>
              </div>

              {/* SLIDER BAR / DIVIDER LINE */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-[#c5a981] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag Handle Dial */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#c5a981] shadow-lg shadow-black/10 flex items-center justify-center border border-white/20">
                  <div className="flex gap-0.5">
                    <div className="h-3 w-[1px] bg-zinc-955" />
                    <div className="h-3 w-[1px] bg-zinc-955" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AGENCY SERVICES GRID */}
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-serif text-zinc-900 dark:text-white">Our Creative Capabilities</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">End-to-end production assets custom-tailored to distribute property value.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((srv) => {
                const Icon = srv.icon;
                return (
                  <div 
                    key={srv.title} 
                    className="glass-card p-8 rounded-lg flex flex-col gap-4 relative group hover:border-[#c5a981]/30"
                  >
                    <div className="h-10 w-10 rounded bg-[#c5a981]/10 flex items-center justify-center border border-[#c5a981]/20">
                      <Icon className="h-5 w-5 text-[#c5a981]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-serif text-zinc-900 dark:text-white group-hover:text-[#c5a981] transition-colors">{srv.title}</h3>
                      <p className="text-zinc-650 dark:text-zinc-400 text-xs font-light leading-relaxed">{srv.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CASE STUDIES */}
          <div className="space-y-12 border-t border-zinc-200 dark:border-zinc-800/40 pt-16">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-serif text-zinc-900 dark:text-white">Featured Campaigns</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">How we translate digital media impressions into transaction closures.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {caseStudies.map((cs) => (
                <div key={cs.title} className="glass-card rounded-lg overflow-hidden flex flex-col md:flex-row h-full">
                  <div className="relative h-56 md:h-auto md:w-2/5 shrink-0 bg-zinc-100 dark:bg-zinc-900/60">
                    <Image src={cs.image} alt={cs.title} fill className="object-cover" />
                  </div>
                  <div className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs text-[#c5a981] uppercase tracking-widest font-semibold block">{cs.role}</span>
                      <h3 className="text-xl font-serif text-zinc-900 dark:text-white">{cs.title}</h3>
                      <p className="text-zinc-650 dark:text-zinc-400 text-xs font-light leading-relaxed">{cs.desc}</p>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/50 pt-4">
                      <div>
                        <span className="text-zinc-500 dark:text-zinc-450 text-xs uppercase tracking-widest font-light block">Campaign Result</span>
                        <span className="text-[#c5a981] text-sm font-semibold uppercase">{cs.result}</span>
                      </div>
                      <Link 
                        href="/contact"
                        className="flex items-center gap-1 text-xs text-zinc-900 dark:text-zinc-200 uppercase tracking-widest font-semibold hover:text-[#c5a981] transition-colors"
                      >
                        Enquire <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TESTIMONIALS SLIDER */}
          <div className="space-y-12 border-t border-zinc-200 dark:border-zinc-800/40 pt-16">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-serif text-zinc-900 dark:text-white">Developer Reviews</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">Feedback from property brands that leverage the Bijou distribution engine.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((test, index) => (
                <div key={index} className="glass-card p-8 rounded-lg relative space-y-4">
                  <MessageSquare className="absolute top-6 right-6 h-6 w-6 text-zinc-100 dark:text-zinc-800/30" />
                  <div className="flex gap-0.5 text-[#c5a981]">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-[#c5a981]" />)}
                  </div>
                  <p className="text-zinc-700 dark:text-zinc-350 text-xs font-light leading-relaxed italic font-serif">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                  <div className="border-t border-zinc-200 dark:border-zinc-800/40 pt-3">
                    <h4 className="text-zinc-900 dark:text-zinc-150 text-xs font-semibold">{test.author}</h4>
                    <span className="text-zinc-500 dark:text-zinc-450 text-xs">{test.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
