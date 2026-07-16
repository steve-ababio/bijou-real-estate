"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Building, Calendar, BarChart3, Coins, Key, 
  Paintbrush, ShieldCheck, ArrowRight 
} from "lucide-react";

const serviceSections = [
  {
    id: "property-sales",
    title: "Property Sales & Brokerage",
    subtitle: "Residential & Commercial Placements",
    icon: Building,
    desc: "Representing buyers and sellers in Cantonments, Airport Residential, Labone, and East Legon. We combine extensive database intelligence with premium photography and private viewings to broker high-end sales efficiently.",
    deliverables: [
      "Property valuation & positioning analyses",
      "Off-market representation for VIP clients",
      "Drafting legal contracts & coordinating titles",
      "Developer representation for bulk units sales"
    ]
  },
  {
    id: "airbnb",
    title: "Airbnb & Short-Term Management",
    subtitle: "Turnkey Hospitality Distribution",
    icon: Calendar,
    desc: "Under the Bijou Living brand, we convert premium apartments into high-performing short-term stays. We manage listings across platforms, coordinate check-ins, guest relations, laundry, and maintaining consistent 5-star reviews.",
    deliverables: [
      "Dynamic pricing optimization & channel syncing",
      "24/7 guest communications & check-in coordinators",
      "Hotel-grade cleaning, linen service & toiletries replacement",
      "Host dashboard detailing real-time occupancy statistics"
    ]
  },
  {
    id: "property-management",
    title: "Long-Term Property Management",
    subtitle: "Asset Maintenance & Tenant Welfare",
    icon: Key,
    desc: "Full-service management of residential complexes and individual investment units. We handle marketing vacancy units, screening corporate tenants, coordinating service fees, and conducting routine engineering maintenance audits.",
    deliverables: [
      "Tenant placement, reference checks & contract administration",
      "Rent collections & utility billing accounts management",
      "Preventative maintenance & regular inspections",
      "Disbursement statements & tax support for landlords"
    ]
  },
  {
    id: "advisory",
    title: "Investment Advisory",
    subtitle: "Feasibility Studies & ROI Optimization",
    icon: Coins,
    desc: "Guiding institutional investors and private individuals to high-yield real estate projects in Ghana. We conduct land title checks, analyze market demand dynamics, review development plans, and structure optimal purchase timings.",
    deliverables: [
      "ROI and yield projections for off-plan acquisitions",
      "Feasibility studies & land acquisition validation",
      "Structuring joint venture (JV) agreements",
      "Expat wealth repatriation real estate portfolios"
    ]
  },
  {
    id: "developer-marketing",
    title: "Developer Marketing",
    subtitle: "Digital Distribution & Launch Campaigns",
    icon: BarChart3,
    desc: "We help property developers sell out developments before completion. Leveraging our Bijou Media agency, we produce cinematic video walks, handle social distribution, design brochures, and host exclusive launch campaigns.",
    deliverables: [
      "Brochure, brand identity & print asset creation",
      "High-end render coordination & virtual model tours",
      "Rooftop launch events & developer panels coordination",
      "Targeted lead generation campaigns across West Africa"
    ]
  },
  {
    id: "interior-styling",
    title: "Interior Styling & Staging",
    subtitle: "Aesthetics That Drive Bookings",
    icon: Paintbrush,
    desc: "Staging residential properties to maximize sales values or short-term nightly rates. We source customized, premium local furniture and luxury imported linens to create photogenic spaces ready for our media agency cameras.",
    deliverables: [
      "Space planning & moodboard specifications",
      "Furniture, fixtures & equipment (FF&E) procurement",
      "Local art staging & styling installations",
      "Fast turnarounds for instant Airbnb readiness"
    ]
  }
];

export default function ServicesPage() {
  // Smooth scroll to hash anchor on mount
  useEffect(() => {
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] text-[#122221] dark:text-[#F4F7F6] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          
          {/* Header */}
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a981] font-semibold font-sans">Our Capabilities</span>
            <h1 className="text-4xl md:text-5xl font-serif text-zinc-900 dark:text-white tracking-tight">
              Real Estate Services & Advisory
            </h1>
            <p className="text-zinc-650 dark:text-zinc-400 text-sm font-light leading-relaxed">
              We leverage media authority, structured asset management, and investment advisory layers to maximize capital growth and occupancy yields across Ghana&apos;s primary locations.
            </p>
          </div>

          {/* Services Stacked Sections */}
          <div className="space-y-16">
            {serviceSections.map((section) => {
              const Icon = section.icon;
              return (
                <div 
                  key={section.id} 
                  id={section.id} 
                  className="scroll-mt-28 glass-card p-8 md:p-12 rounded-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden"
                >
                  {/* Icon Column (2/12) */}
                  <div className="lg:col-span-2">
                    <div className="h-14 w-14 rounded-lg bg-[#c5a981]/10 border border-[#c5a981]/20 flex items-center justify-center text-[#c5a981]">
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>

                  {/* Core Description Column (5/12) */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs text-[#c5a981] uppercase tracking-widest font-semibold block">{section.subtitle}</span>
                      <h2 className="text-2xl md:text-3xl font-serif text-zinc-900 dark:text-white font-medium">{section.title}</h2>
                    </div>
                    <p className="text-zinc-650 dark:text-zinc-400 text-sm font-light leading-relaxed">
                      {section.desc}
                    </p>
                    <Link
                      href={`/contact?service=${section.id}`}
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:text-[#c5a981] dark:hover:text-[#c5a981] uppercase tracking-widest font-semibold transition-colors pt-2"
                    >
                      Enquire For Service <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Deliverables Column (5/12) */}
                  <div className="lg:col-span-5 bg-zinc-100/30 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 rounded-lg p-6 space-y-4">
                    <h4 className="text-xs uppercase tracking-widest font-semibold text-[#c5a981]">Scope of Provision</h4>
                    <ul className="space-y-3">
                      {section.deliverables.map((item, index) => (
                        <li key={index} className="flex gap-2.5 items-start text-zinc-700 dark:text-zinc-400 text-xs font-light">
                          <ShieldCheck className="h-4.5 w-4.5 text-[#c5a981] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Box */}
          <div className="glass-card p-10 md:p-12 rounded-lg text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden shadow-sm">
            <h3 className="text-2xl font-serif text-zinc-900 dark:text-white">Need a Custom Advisory Proposal?</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs font-light max-w-lg mx-auto leading-relaxed">
              If you are a land developer planning to build, or an institutional fund looking for customized relocation/placement audits, schedule an advisory consultation.
            </p>
            <div className="pt-2">
              <Link
                href="/contact?tab=consultation"
                className="px-8 py-3.5 bg-[#c5a981] hover:bg-[#c5a981]/90 text-zinc-955 text-xs tracking-widest uppercase font-semibold rounded transition-colors duration-300 inline-block shadow-sm"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
