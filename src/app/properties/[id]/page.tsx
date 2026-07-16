"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { propertiesData } from "@/data/properties";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  BedDouble, Bath, Maximize2, Compass, MapPin, 
  Calendar, Calculator, Percent, Sparkles, 
  FileText, CheckCircle2 
} from "lucide-react";

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const property = propertiesData.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  // Gallery State
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Media Tab State: 'images' | 'video' | 'virtual'
  const [activeMediaTab, setActiveMediaTab] = useState<"images" | "video" | "virtual">("images");

  // Booking Form State
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Mortgage Calculator State (for Buying)
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(7.5);
  const [loanTermYears, setLoanTermYears] = useState(20);

  // ROI Estimator State
  const [estMonthlyRent, setEstMonthlyRent] = useState(property.rentalEstimate || 5000);
  const [estOccupancyPct, setEstOccupancyPct] = useState(85);

  // Virtual Tour State
  const [virtualHotspot, setVirtualHotspot] = useState<string>("entrance");
  const [panOffset, setPanOffset] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const panStartX = useRef(0);
  const panLastOffset = useRef(0);

  const virtualRooms: Record<string, {
    name: string;
    image: string;
    hotspots: Array<{ label: string; target: string; top: string; left: string }>;
  }> = {
    entrance: {
      name: "Grand Entrance Portal",
      image: property.gallery[0] || "/villa_cantonments.png",
      hotspots: [
        { label: "Go to Main Salon", target: "living", top: "52%", left: "62%" },
        { label: "Go to Master Suite", target: "bedroom", top: "45%", left: "28%" }
      ]
    },
    living: {
      name: "Main Salon",
      image: property.gallery[1] || "/apartment_airport_city.png",
      hotspots: [
        { label: "Back to Entrance Portal", target: "entrance", top: "58%", left: "18%" },
        { label: "Go to Rooftop Sun-Deck", target: "terrace", top: "42%", left: "74%" }
      ]
    },
    bedroom: {
      name: "Master Sanctuary Suite",
      image: property.gallery[2] || "/villa_cantonments.png",
      hotspots: [
        { label: "Back to Entrance Portal", target: "entrance", top: "52%", left: "82%" }
      ]
    },
    terrace: {
      name: "Rooftop Sun-Deck",
      image: property.gallery[3] || property.gallery[0] || "/apartment_airport_city.png",
      hotspots: [
        { label: "Go down to Main Salon", target: "living", top: "62%", left: "32%" }
      ]
    }
  };

  const handlePanStart = (clientX: number) => {
    setIsPanning(true);
    panStartX.current = clientX;
    panLastOffset.current = panOffset;
  };

  const handlePanMove = (clientX: number) => {
    if (!isPanning) return;
    const dx = clientX - panStartX.current;
    const newOffset = Math.max(-150, Math.min(150, panLastOffset.current + dx));
    setPanOffset(newOffset);
  };

  const handlePanEnd = () => {
    setIsPanning(false);
  };

  // Floor plan active tab
  const [activeFloorPlan, setActiveFloorPlan] = useState<"ground" | "first" | "roof">("ground");

  // Derived Mortgage payment calculation
  const principal = property.price * (1 - downPaymentPct / 100);
  const monthlyRate = (interestRate / 100) / 12;
  const totalPayments = loanTermYears * 12;
  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = totalPayments > 0 ? principal / totalPayments : 0;
  } else {
    const divisor = Math.pow(1 + monthlyRate, totalPayments) - 1;
    const payment = divisor > 0 
      ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) / divisor 
      : 0;
    monthlyPayment = Number.isNaN(payment) ? 0 : payment;
  }

  // Derived ROI calculation
  const yearlyGross = estMonthlyRent * 12 * (estOccupancyPct / 100);
  const roi = property.price > 0 ? (yearlyGross / property.price) * 100 : 0;
  const calculatedRoi = Number.isNaN(roi) ? 0 : roi;

  const handleBookViewing = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingName("");
      setBookingEmail("");
      setBookingDate("");
      setBookingTime("");
    }, 5000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-24 pb-20 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* HEADER PATH */}
          <div className="flex items-center gap-2 text-xs text-zinc-550 dark:text-zinc-450 uppercase tracking-widest mb-6 font-semibold">
            <Link href="/properties" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-[#E04F5F]">{property.title}</span>
          </div>

          {/* GRID LAYOUT FOR MEDIA AND CALCULATORS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* MEDIA HUB */}
              <div className="space-y-4">
                {/* Media Tab Selectors */}
                <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800/40 pb-3">
                  <button
                    onClick={() => setActiveMediaTab("images")}
                    className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border-b-2 transition-all ${
                      activeMediaTab === "images"
                        ? "border-[#E04F5F] text-zinc-900 dark:text-white font-bold"
                        : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    Gallery Images
                  </button>
                  <button
                    onClick={() => setActiveMediaTab("video")}
                    className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border-b-2 transition-all ${
                      activeMediaTab === "video"
                        ? "border-[#E04F5F] text-zinc-900 dark:text-white font-bold"
                        : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    Video Walkthrough
                  </button>
                  <button
                    onClick={() => setActiveMediaTab("virtual")}
                    className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border-b-2 transition-all ${
                      activeMediaTab === "virtual"
                        ? "border-[#E04F5F] text-zinc-900 dark:text-white font-bold"
                        : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    Virtual 3D Tour
                  </button>
                </div>

                {/* Tab Screens */}
                <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm">
                  <AnimatePresence mode="wait">
                    {/* IMAGES TAB */}
                    {activeMediaTab === "images" && (
                      <motion.div
                        key="gallery"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={property.gallery[activeImageIndex]}
                          alt={`${property.title} - View ${activeImageIndex + 1}`}
                          fill
                          className="object-cover"
                          priority
                        />
                        {/* Thumbnails Overlay */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md p-1.5 rounded-2xl border border-zinc-200/40 dark:border-zinc-800/40">
                          {property.gallery.map((img, index) => (
                            <button
                              key={index}
                              onClick={() => setActiveImageIndex(index)}
                              className={`relative h-10 w-16 rounded-xl overflow-hidden border-2 transition-all ${
                                activeImageIndex === index ? "border-[#E04F5F]" : "border-transparent opacity-70 hover:opacity-100"
                              }`}
                            >
                              <Image src={img} alt="" fill className="object-cover" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* VIDEO TAB */}
                    {activeMediaTab === "video" && (
                      <motion.div
                        key="video"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full w-full relative"
                      >
                        <video
                          src={property.videoUrl}
                          controls
                          autoPlay
                          muted
                          loop
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    )}

                    {/* VIRTUAL TOUR TAB */}
                    {activeMediaTab === "virtual" && (
                      <motion.div
                        key="virtual"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full w-full relative overflow-hidden bg-zinc-955 cursor-grab active:cursor-grabbing select-none"
                        onMouseDown={(e) => handlePanStart(e.clientX)}
                        onMouseMove={(e) => handlePanMove(e.clientX)}
                        onMouseUp={handlePanEnd}
                        onMouseLeave={handlePanEnd}
                        onTouchStart={(e) => handlePanStart(e.touches[0].clientX)}
                        onTouchMove={(e) => handlePanMove(e.touches[0].clientX)}
                        onTouchEnd={handlePanEnd}
                      >
                        {/* 360 Panning Viewport */}
                        <div 
                          className="absolute inset-0 w-[130%] h-full left-[-15%] transition-transform duration-75 ease-out"
                          style={{ transform: `translateX(${panOffset}px)` }}
                        >
                          <Image
                            src={virtualRooms[virtualHotspot]?.image || "/villa_cantonments.png"}
                            alt={virtualRooms[virtualHotspot]?.name || "Virtual view"}
                            fill
                            className="object-cover pointer-events-none"
                            priority
                          />

                          {/* Render Hotspots inside the panned container */}
                          {virtualRooms[virtualHotspot]?.hotspots.map((hotspot, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setVirtualHotspot(hotspot.target);
                                setPanOffset(0);
                              }}
                              style={{ top: hotspot.top, left: hotspot.left }}
                              className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E04F5F]/95 text-white flex items-center justify-center border border-white shadow-lg cursor-pointer hover:scale-110 transition-transform group/spot z-20"
                            >
                              <div className="absolute inset-0 rounded-full bg-[#E04F5F] animate-ping opacity-60" />
                              <Compass className="h-4 w-4 animate-pulse" />
                              {/* Label tooltip */}
                              <span className="absolute bottom-full mb-2 bg-zinc-950/90 text-white text-[9px] uppercase tracking-wider font-bold px-2 py-1 rounded border border-zinc-800 backdrop-blur-md opacity-0 group-hover/spot:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                {hotspot.label}
                              </span>
                            </button>
                          ))}
                        </div>

                        {/* Top Overlay: Digital Compass & Active Room Readout */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none z-30">
                          <div className="bg-zinc-950/80 border border-zinc-800 text-white rounded-xl px-3.5 py-2 backdrop-blur-md flex flex-col gap-0.5 shadow-lg">
                            <span className="text-[9px] text-[#c5a981] uppercase tracking-widest font-bold">Active Sanctuary Room</span>
                            <span className="text-xs font-semibold">{virtualRooms[virtualHotspot]?.name}</span>
                          </div>
                          
                          <div className="bg-zinc-950/80 border border-zinc-800 text-white rounded-xl px-3.5 py-2 backdrop-blur-md flex items-center gap-2 shadow-lg text-[10px] uppercase font-bold tracking-widest">
                            <Compass className="h-4 w-4 text-[#c5a981] animate-spin-slow" />
                            <span>Heading: {Math.round(180 + (panOffset / 150) * 45)}° {panOffset > 0 ? "E" : panOffset < 0 ? "W" : "N"}</span>
                          </div>
                        </div>

                        {/* Bottom Overlay: Quick Room Jumper & Drag Instructions */}
                        <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row justify-between items-center gap-3 pointer-events-none z-30">
                          <div className="bg-zinc-950/80 border border-zinc-800 text-zinc-300 rounded-full px-4 py-1.5 backdrop-blur-md text-[9px] uppercase tracking-widest font-semibold flex items-center gap-1">
                            <span className="h-1.5 w-1.5 bg-[#E04F5F] rounded-full animate-pulse" />
                            Drag to look around
                          </div>

                          <div className="flex gap-1.5 pointer-events-auto bg-zinc-950/80 border border-zinc-800 p-1 rounded-full backdrop-blur-md">
                            {Object.entries(virtualRooms).map(([id, room]) => (
                              <button
                                key={id}
                                onClick={() => {
                                  setVirtualHotspot(id);
                                  setPanOffset(0);
                                }}
                                className={`px-3 py-1.5 rounded-full text-[9px] uppercase font-bold tracking-wider transition-all ${
                                  virtualHotspot === id 
                                    ? "bg-[#E04F5F] text-white" 
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                                }`}
                              >
                                {room.name.split(" ")[0]}
                              </button>
                            ))}
                          </div>
                        </div>

                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* SPECIFICATION METADATA */}
              <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm transition-colors">
                <div className="space-y-1 border-r border-zinc-100 dark:border-zinc-800/50">
                  <span className="text-zinc-400 dark:text-zinc-550 text-xs uppercase tracking-wider font-semibold block">Location</span>
                  <span className="block text-zinc-900 dark:text-zinc-200 text-sm font-bold">{property.location}</span>
                </div>
                {property.beds && (
                  <div className="space-y-1 md:border-r border-zinc-100 dark:border-zinc-800/50">
                    <span className="text-zinc-400 dark:text-zinc-550 text-xs uppercase tracking-wider font-semibold block">Bedrooms</span>
                    <span className="block text-zinc-900 dark:text-zinc-200 text-sm font-bold flex items-center justify-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-[#c5a981]" /> {property.beds}
                    </span>
                  </div>
                )}
                {property.baths && (
                  <div className="space-y-1 border-r border-zinc-100 dark:border-zinc-800/50">
                    <span className="text-zinc-400 dark:text-zinc-550 text-xs uppercase tracking-wider font-semibold block">Bathrooms</span>
                    <span className="block text-zinc-900 dark:text-zinc-200 text-sm font-bold flex items-center justify-center gap-1.5">
                      <Bath className="h-4 w-4 text-[#c5a981]" /> {property.baths}
                    </span>
                  </div>
                )}
                <div className="space-y-1">
                  <span className="text-zinc-400 dark:text-zinc-555 text-xs uppercase tracking-wider font-semibold block">Internal Area</span>
                  <span className="block text-zinc-900 dark:text-zinc-200 text-sm font-bold flex items-center justify-center gap-1.5">
                    <Maximize2 className="h-4 w-4 text-[#c5a981]" /> {property.area} sqm
                  </span>
                </div>
              </div>

              {/* DESCRIPTION & CORE AMENITIES */}
              <div className="bg-white dark:bg-[#121212] p-6 md:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800/50 pb-3 font-serif">The Narrative</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
                <div className="border-t border-zinc-100 dark:border-zinc-800/50 pt-6">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200 mb-4">Key Characteristics</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {property.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 text-xs font-light">
                        <Sparkles className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* FLOOR PLANS */}
              <div className="bg-white dark:bg-[#121212] p-6 md:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 transition-colors">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white font-serif">Floor Layouts</h3>
                <div className="flex gap-2 border-b border-zinc-100 dark:border-zinc-800/50 pb-2">
                  <button
                    onClick={() => setActiveFloorPlan("ground")}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider font-bold border-b-2 ${
                      activeFloorPlan === "ground" ? "border-[#E04F5F] text-zinc-900 dark:text-white" : "border-transparent text-zinc-400 hover:text-zinc-600"
                    }`}
                  >
                    Ground Floor
                  </button>
                  <button
                    onClick={() => setActiveFloorPlan("first")}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider font-bold border-b-2 ${
                      activeFloorPlan === "first" ? "border-[#E04F5F] text-zinc-900 dark:text-white" : "border-transparent text-zinc-400 hover:text-zinc-600"
                    }`}
                  >
                    First Level
                  </button>
                  <button
                    onClick={() => setActiveFloorPlan("roof")}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider font-bold border-b-2 ${
                      activeFloorPlan === "roof" ? "border-[#E04F5F] text-zinc-900 dark:text-white" : "border-transparent text-zinc-400 hover:text-zinc-600"
                    }`}
                  >
                    Penthouse/Rooftop
                  </button>
                </div>
                <div className="flex items-center justify-center min-h-[240px] md:aspect-[16/9] relative overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-zinc-200/40 dark:border-zinc-800/55 p-6">
                  <div className="text-center space-y-3 max-w-sm px-6 z-10">
                    <FileText className="h-7 w-7 text-[#c5a981] mx-auto opacity-70" />
                    <h4 className="text-zinc-850 dark:text-zinc-200 text-xs font-bold uppercase tracking-wider">
                      {activeFloorPlan === "ground" && "Ground Floor Layout - 220 sqm"}
                      {activeFloorPlan === "first" && "First Level Layout - 200 sqm"}
                      {activeFloorPlan === "roof" && "Rooftop Terrace Layout - 180 sqm"}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light">
                      Includes details for master suite configurations, service stairways, and external balcony boundaries.
                    </p>
                    <button className="px-5 py-2.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded-full text-xs tracking-wider uppercase font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#c5a981] transition-colors shadow-sm">
                      Download PDF Blueprints
                    </button>
                  </div>
                </div>
              </div>

              {/* INTERACTIVE GEOGRAPHIC MAP */}
              <div className="bg-white dark:bg-[#121212] p-6 md:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 transition-colors">
                <div className="flex justify-between items-end border-b border-zinc-100 dark:border-zinc-800/50 pb-3">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white font-serif">Geographic Profile</h3>
                  <div className="flex items-center gap-1 text-[#c5a981] text-xs font-semibold">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Coordinates: {property.coordinates.lat}, {property.coordinates.lng}</span>
                  </div>
                </div>
                
                <div className="h-72 w-full rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 overflow-hidden relative bg-zinc-50 dark:bg-zinc-900/60 flex flex-col justify-between p-5">
                  <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] dark:bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-4 max-w-xs space-y-2 backdrop-blur-md shadow-sm">
                      <h4 className="text-zinc-850 dark:text-zinc-250 text-xs font-bold uppercase tracking-wider">Local Proximity Index</h4>
                      <ul className="text-xs text-zinc-500 dark:text-zinc-400 space-y-1 font-medium">
                        <li className="flex justify-between gap-4"><span>Kotoka Intl Airport</span> <span className="text-[#c5a981]">5 min drive</span></li>
                        <li className="flex justify-between gap-4"><span>French Embassy</span> <span className="text-[#c5a981]">2 min walk</span></li>
                        <li className="flex justify-between gap-4"><span>Cantonments Polo Club</span> <span className="text-[#c5a981]">4 min drive</span></li>
                      </ul>
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <button className="h-7 w-7 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-350 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-800/50 shadow-sm text-sm font-bold transition-colors">+</button>
                      <button className="h-7 w-7 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-350 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-800/50 shadow-sm text-sm font-bold transition-colors">-</button>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-center items-center h-16">
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1] }} 
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-4.5 w-4.5 bg-[#E04F5F] rounded-full flex items-center justify-center shadow-lg shadow-[#E04F5F]/40"
                    >
                      <div className="h-1.5 w-1.5 bg-white rounded-full" />
                    </motion.div>
                  </div>

                  <div className="relative z-10 text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold flex justify-between border-t border-zinc-200 dark:border-zinc-800/40 pt-3 bg-zinc-50/50 dark:bg-zinc-900/10 p-2 rounded-xl">
                    <span>Cantonments Enclave</span>
                    <span>Accra, GH</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
              
              {/* PRICE & TAG PANEL */}
              <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-4 transition-colors">
                <div className="space-y-1">
                  <span className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider font-semibold block">Listing Price</span>
                  <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white font-serif">
                    {property.isMonthly 
                      ? `$${property.price.toLocaleString()} / month`
                      : `$${property.price.toLocaleString()}`}
                  </h2>
                </div>
                <div className="flex gap-2">
                  <span className="bg-[#EFF2F1] dark:bg-zinc-900 text-[#122221] dark:text-zinc-200 border border-zinc-200/20 dark:border-zinc-800/40 rounded-full px-3 py-1.5 text-xs font-bold tracking-wider w-full text-center">
                    {property.isMonthly ? "Leasehold" : "Freehold"}
                  </span>
                  <span className="bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800/50 rounded-full px-3 py-1.5 text-xs font-bold tracking-wider w-full text-center shadow-sm">
                    Verified Asset
                  </span>
                </div>
              </div>

              {/* BOOK A VIEWING FORM */}
              <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors">
                <div>
                  <h4 className="text-zinc-900 dark:text-white font-bold text-sm">Schedule a Viewing</h4>
                  <p className="text-xs text-zinc-400 dark:text-zinc-455 font-light mt-1">
                    Arrange a private physical or live video tour of this listing with our local advisors.
                  </p>
                </div>

                {bookingSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-2xl border border-green-200 bg-green-50/50 text-center space-y-3"
                  >
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto" />
                    <h5 className="text-xs font-semibold text-green-700">Request Scheduled</h5>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                      A senior advisor from Bijou will email you shortly with access parameters.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBookViewing} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[11px] uppercase tracking-wider text-zinc-450 dark:text-zinc-500 font-bold block">Your Name</label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="e.g. Kenneth Mensah"
                        className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] uppercase tracking-wider text-zinc-455 dark:text-zinc-500 font-bold block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="e.g. k.mensah@gmail.com"
                        className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-455 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-455 dark:text-zinc-500 font-bold block">Select Date</label>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2 text-xs text-[#122221] dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-455 dark:text-zinc-500 font-bold block">Time Window</label>
                        <input
                          type="time"
                          required
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2 text-xs text-[#122221] dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#E04F5F] hover:bg-[#C13F4F] text-white text-xs uppercase tracking-wider font-bold rounded-full transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      Book Tour
                      <Calendar className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>

              {/* MORTGAGE CALCULATOR */}
              {!property.isMonthly && (
                <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors">
                  <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800/60 pb-3">
                    <Calculator className="h-5 w-5 text-[#c5a981]" />
                    <h4 className="text-zinc-900 dark:text-white font-bold text-sm">Mortgage Estimator</h4>
                  </div>

                  <div className="space-y-5">
                    {/* Down Payment Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-450">Down Payment ({downPaymentPct}%)</span>
                        <span className="text-zinc-800 dark:text-zinc-200 font-bold">${(property.price * (downPaymentPct / 100)).toLocaleString()}</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="50"
                        step="5"
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full accent-[#E04F5F] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Interest Rate Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-450">Interest Rate</span>
                        <span className="text-zinc-800 dark:text-zinc-200 font-bold">{interestRate}%</span>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="18"
                        step="0.5"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full accent-[#E04F5F] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Loan Term Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-450">Amortization Period</span>
                        <span className="text-zinc-800 dark:text-zinc-200 font-bold">{loanTermYears} Years</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        step="5"
                        value={loanTermYears}
                        onChange={(e) => setLoanTermYears(Number(e.target.value))}
                        className="w-full accent-[#E04F5F] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Monthly Calculation Output */}
                    <div className="bg-[#EFF2F1] dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/40 rounded-2xl p-4 text-center space-y-1">
                      <span className="text-zinc-450 dark:text-zinc-500 text-xs uppercase tracking-wider font-semibold block animate-pulse">Monthly Installment</span>
                      <span className="block text-2xl font-extrabold text-[#c5a981]">
                        ${Math.round(monthlyPayment).toLocaleString()}
                      </span>
                      <span className="block text-[10px] text-zinc-450 dark:text-zinc-500 font-medium">
                        Principal amount: ${(property.price * (1 - downPaymentPct / 100)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* INVESTMENT ESTIMATOR */}
              {property.rentalEstimate && (
                <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors">
                  <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800/60 pb-3">
                    <Percent className="h-5 w-5 text-[#c5a981]" />
                    <h4 className="text-zinc-900 dark:text-white font-bold text-sm">Investment Yield Estimator</h4>
                  </div>

                  <div className="space-y-5">
                    {/* Monthly Rental Rate Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-455">Monthly Lease Rate</span>
                        <span className="text-zinc-800 dark:text-zinc-200 font-bold">${estMonthlyRent.toLocaleString()}</span>
                      </div>
                      <input
                        type="range"
                        min={Math.round(property.rentalEstimate * 0.6)}
                        max={Math.round(property.rentalEstimate * 1.5)}
                        step={100}
                        value={estMonthlyRent}
                        onChange={(e) => setEstMonthlyRent(Number(e.target.value))}
                        className="w-full accent-[#E04F5F] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Occupancy Rate Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-455">Expected Occupancy</span>
                        <span className="text-zinc-800 dark:text-zinc-200 font-bold">{estOccupancyPct}%</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="100"
                        step="5"
                        value={estOccupancyPct}
                        onChange={(e) => setEstOccupancyPct(Number(e.target.value))}
                        className="w-full accent-[#E04F5F] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Yield / Returns Outputs */}
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="bg-[#E1EFE0]/70 dark:bg-[#E1EFE0]/10 border border-[#D0E5CE]/50 dark:border-green-800/30 rounded-2xl p-3 space-y-0.5">
                        <span className="text-[#345C33] dark:text-green-400 text-xs uppercase tracking-wider font-bold block">Net Yield (ROI)</span>
                        <span className="block text-base font-extrabold text-zinc-900 dark:text-zinc-100">
                          {calculatedRoi.toFixed(1)}%
                        </span>
                      </div>
                      <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/40 rounded-2xl p-3 space-y-0.5">
                        <span className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider font-bold block">Yearly Gross</span>
                        <span className="block text-base font-extrabold text-zinc-900 dark:text-zinc-100">
                          ${Math.round(estMonthlyRent * 12 * (estOccupancyPct / 100)).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
