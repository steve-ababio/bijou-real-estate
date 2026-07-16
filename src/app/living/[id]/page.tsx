"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { livingData } from "@/data/living";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Star, MapPin, CheckCircle2, MessageSquare, User, Check 
} from "lucide-react";

export default function LivingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const stay = livingData.find((s) => s.id === id);

  if (!stay) {
    notFound();
  }

  // Booking Calculator States
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Concierge Checklist States
  const [conciergeServices, setConciergeServices] = useState({
    airportPickup: false,
    privateChef: false,
    laundry: false,
    carHire: false,
    localExperiences: false,
    extraCleaning: false,
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  // Rates
  const cleaningFee = 50;
  const serviceFeePct = 10;
  const taxPct = 5;

  // Add-on Prices
  const prices = {
    airportPickup: 40,
    privateChef: 120, // per night/day
    laundry: 25,
    carHire: 95, // per night/day
    localExperiences: 150,
    extraCleaning: 15,
  };

  // Derived Nights calculation
  let nights = 1;
  if (checkIn && checkOut) {
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    if (!isNaN(date1.getTime()) && !isNaN(date2.getTime())) {
      const diffTime = Math.abs(date2.getTime() - date1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      nights = diffDays > 0 ? diffDays : 1;
    }
  }

  // Calculate breakdown
  const accommodationTotal = stay.price * nights;
  
  let conciergeTotal = 0;
  if (conciergeServices.airportPickup) conciergeTotal += prices.airportPickup;
  if (conciergeServices.privateChef) conciergeTotal += prices.privateChef * nights;
  if (conciergeServices.laundry) conciergeTotal += prices.laundry;
  if (conciergeServices.carHire) conciergeTotal += prices.carHire * nights;
  if (conciergeServices.localExperiences) conciergeTotal += prices.localExperiences;
  if (conciergeServices.extraCleaning) conciergeTotal += prices.extraCleaning;

  const subtotal = accommodationTotal + conciergeTotal + cleaningFee;
  const serviceCharge = subtotal * (serviceFeePct / 100);
  const taxCharge = subtotal * (taxPct / 100);
  const grandTotal = subtotal + serviceCharge + taxCharge;

  const handleInstantBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  // Generate WhatsApp Direct Link
  const getWhatsAppLink = () => {
    const message = `Hello Bijou Living, I would like to book ${stay.title} in ${stay.location}.\nDates: ${checkIn || "TBD"} to ${checkOut || "TBD"}.\nNights: ${nights}.\nRequested Concierge Services: ${
      Object.entries(conciergeServices)
        .filter(([, active]) => active)
        .map(([name]) => name)
        .join(", ") || "None"
    }.\nEstimated Total: $${Math.round(grandTotal)}.`;
    
    return `https://wa.me/233501234567?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-zinc-550 dark:text-zinc-450 uppercase tracking-widest mb-6 font-semibold">
            <Link href="/living" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Living</Link>
            <span>/</span>
            <span className="text-[#c5a981]">{stay.title}</span>
          </div>

          {/* Heading */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-serif text-zinc-900 dark:text-white font-medium">{stay.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-550 dark:text-zinc-400 font-light">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-[#c5a981]" />
                  {stay.location}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4.5 w-4.5 fill-[#c5a981] text-[#c5a981]" />
                  {stay.rating} ({stay.reviewsCount} reviews)
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <span className="text-xs text-zinc-500 dark:text-zinc-450 uppercase tracking-widest block font-light">Base Rate</span>
              <span className="text-2xl font-serif text-zinc-900 dark:text-white font-semibold">
                ${stay.price} <span className="text-xs text-zinc-500 dark:text-zinc-450 font-normal">/ {stay.isMonthly ? "month" : "night"}</span>
              </span>
            </div>
          </div>

          {/* Media Showcase */}
          <div className="relative aspect-[21/9] w-full rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-900/65 border border-zinc-200 dark:border-zinc-800/60 mb-10">
            <Image
              src={stay.image}
              alt={stay.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Details, Amenities, Concierge checklist descriptions, Reviews */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Description */}
              <div className="space-y-4">
                <h3 className="text-xl font-serif text-zinc-900 dark:text-white">The Sanctuary</h3>
                <p className="text-zinc-650 dark:text-zinc-400 text-sm font-light leading-relaxed">
                  {stay.description}
                </p>
              </div>

              {/* Amenities */}
              <div className="space-y-4 border-t border-zinc-200 dark:border-zinc-800/40 pt-6">
                <h3 className="text-xl font-serif text-zinc-900 dark:text-white">Amenities Offered</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {stay.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-400 font-light">
                      <div className="h-5 w-5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 flex items-center justify-center text-[#c5a981]">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Concierge Section */}
              <div className="space-y-4 border-t border-zinc-200 dark:border-zinc-800/40 pt-6">
                <h3 className="text-xl font-serif text-zinc-900 dark:text-white">Bijou Elite Concierge</h3>
                <p className="text-xs text-zinc-650 dark:text-zinc-400 font-light leading-relaxed mb-4">
                  Complement your stay by attaching custom hospitality provisions. Check items on the right booking panel to adjust scheduling.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-card p-4 rounded space-y-1">
                    <h4 className="text-zinc-900 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider">Airport Pickup</h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-light">Airport greeting by professional chauffeur and luggage assistance directly to your apartment entry.</p>
                  </div>
                  <div className="glass-card p-4 rounded space-y-1">
                    <h4 className="text-zinc-900 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider">Private Executive Chef</h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-light">A certified local private chef preparing gourmet continental or authentic Ghanaian cuisines daily.</p>
                  </div>
                  <div className="glass-card p-4 rounded space-y-1">
                    <h4 className="text-zinc-900 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider">Private Car Hire</h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-light">Premium SUV or sedan lease with high-end driver credentials to navigate Accra comfortably.</p>
                  </div>
                  <div className="glass-card p-4 rounded space-y-1">
                    <h4 className="text-zinc-900 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider">Curated Experiences</h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-light">Private day tours to historical sites, art galleries, canopy walks, and fine dining hotspots.</p>
                  </div>
                </div>
              </div>

              {/* Reviews */}
              <div className="space-y-6 border-t border-zinc-200 dark:border-zinc-800/40 pt-6">
                <h3 className="text-xl font-serif text-zinc-900 dark:text-white">Client Reviews</h3>
                <div className="space-y-6">
                  {stay.reviews.map((rev, index) => (
                    <div key={index} className="glass-card p-6 rounded-lg space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-550 dark:text-zinc-400">
                            <User className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <h4 className="text-zinc-900 dark:text-zinc-200 text-xs font-semibold">{rev.author}</h4>
                            <span className="text-zinc-500 dark:text-zinc-450 text-[10px]">{rev.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 text-[#c5a981]">
                          {Array.from({ length: Math.round(rev.rating) }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-[#c5a981]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light leading-relaxed italic">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Pricing & Date booking widget + Concierge Checklist options */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
              
              {/* BOOKING CALCULATOR BOX */}
              <div className="glass-card p-6 rounded-lg space-y-6 shadow-sm">
                <div>
                  <h4 className="text-zinc-900 dark:text-white font-serif text-lg">Reserve Your Stay</h4>
                  <p className="text-xs text-zinc-650 dark:text-zinc-450 font-light">Instant booking reservation & concierge coordinator.</p>
                </div>

                <AnimatePresence>
                  {bookingSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-4 border border-green-200 bg-green-50/50 rounded text-center space-y-3"
                    >
                      <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto" />
                      <h5 className="text-xs font-semibold text-green-700">Reservation Placed</h5>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                        A booking voucher has been dispatched to {guestEmail}. Our concierge team will reach out to organize access coordinates.
                      </p>
                      <button 
                        onClick={() => setBookingSuccess(false)}
                        className="text-xs uppercase text-[#c5a981] font-semibold tracking-wider hover:text-[#8D7860]"
                      >
                        Reset Booking
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleInstantBook} className="space-y-5">
                      
                      {/* Dates */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-455 font-semibold">Check-In</label>
                          <input
                            type="date"
                            required
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-2.5 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-455 font-semibold">Check-Out</label>
                          <input
                            type="date"
                            required
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-2.5 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Guest details */}
                      <div className="space-y-3 pt-1 border-t border-zinc-200 dark:border-zinc-800/40">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-455 font-semibold">Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ama Serwaa"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-455 font-semibold">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. ama.s@gmail.com"
                            value={guestEmail}
                            onChange={(e) => setGuestEmail(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Concierge Services checklist */}
                      <div className="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800/40">
                        <h5 className="text-xs uppercase tracking-widest text-[#c5a981] font-semibold">Hospitality Add-ons</h5>
                        
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-650 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.airportPickup}
                              onChange={(e) => setConciergeServices({...conciergeServices, airportPickup: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Airport Pickup (+$40)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-655 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.privateChef}
                              onChange={(e) => setConciergeServices({...conciergeServices, privateChef: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Private Chef (+$120/day)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-655 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.laundry}
                              onChange={(e) => setConciergeServices({...conciergeServices, laundry: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Laundry Services (+$25)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-655 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.carHire}
                              onChange={(e) => setConciergeServices({...conciergeServices, carHire: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Private SUV Rental (+$95/day)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-655 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.localExperiences}
                              onChange={(e) => setConciergeServices({...conciergeServices, localExperiences: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Curated Day Tour (+$150)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-light text-zinc-655 dark:text-zinc-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={conciergeServices.extraCleaning}
                              onChange={(e) => setConciergeServices({...conciergeServices, extraCleaning: e.target.checked})}
                              className="accent-[#c5a981]"
                            />
                            <span>Mid-Stay Extra Deep Clean (+$15)</span>
                          </label>
                        </div>
                      </div>

                      {/* Pricing Invoice Box */}
                      <div className="bg-zinc-100/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/40 rounded p-4 space-y-2 text-xs font-light text-zinc-655 dark:text-zinc-400">
                        <div className="flex justify-between">
                          <span className="text-zinc-550">${stay.price} x {nights} night{nights > 1 ? "s" : ""}</span>
                          <span className="text-zinc-900 dark:text-zinc-200 font-medium">${accommodationTotal}</span>
                        </div>
                        {conciergeTotal > 0 && (
                          <div className="flex justify-between">
                            <span className="text-zinc-550">Concierge Provisions</span>
                            <span className="text-zinc-900 dark:text-zinc-200 font-medium">${conciergeTotal}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-zinc-550">Cleaning & Setup</span>
                          <span className="text-zinc-900 dark:text-zinc-200 font-medium">${cleaningFee}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-550">Service Fee ({serviceFeePct}%)</span>
                          <span className="text-zinc-900 dark:text-zinc-200 font-medium">${Math.round(serviceCharge)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-550">Local Tourism Tax ({taxPct}%)</span>
                          <span className="text-zinc-900 dark:text-zinc-200 font-medium">${Math.round(taxCharge)}</span>
                        </div>
                        <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800/60 pt-2 text-sm font-semibold">
                          <span className="text-zinc-900 dark:text-zinc-200">Estimated Total</span>
                          <span className="text-[#c5a981]">${Math.round(grandTotal)}</span>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="space-y-2.5">
                        <button
                          type="submit"
                          className="w-full py-3 bg-[#c5a981] hover:bg-[#c5a981]/90 text-zinc-950 text-xs uppercase tracking-widest font-semibold rounded transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          Book Instantly
                        </button>
                        
                        <a
                          href={getWhatsAppLink()}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-3 border border-green-600/30 hover:border-green-500 text-green-600 text-xs uppercase tracking-widest font-semibold rounded bg-green-50/30 hover:bg-green-50/70 transition-all text-center flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="h-4.5 w-4.5" />
                          Reserve via WhatsApp
                        </a>
                      </div>

                    </form>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
