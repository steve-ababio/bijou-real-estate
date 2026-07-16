"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#E4EBE9] dark:bg-[#0A0A0A] border-t border-zinc-200/60 dark:border-zinc-800/40 pt-16 pb-8 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-1.5">
            <span className="text-[#122221] dark:text-[#F4F7F6] font-extrabold text-lg uppercase tracking-wider transition-colors">
              BIJOU
            </span>
          </Link>
          <p className="text-zinc-650 dark:text-zinc-400 text-xs max-w-sm font-light leading-relaxed">
            Bijou is a modern real estate dashboard and property management agency. We simplify discovering, renting, and staying in exceptional spaces with absolute transparency and design-forward solutions.
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/50 flex items-center justify-center text-zinc-550 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-150 transition-colors"
            >
              <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/50 flex items-center justify-center text-zinc-550 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-150 transition-colors"
            >
              <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/50 flex items-center justify-center text-zinc-550 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-150 transition-colors"
            >
              <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Navigation Columns */}
        <div>
          <h4 className="text-zinc-800 dark:text-zinc-200 text-xs uppercase tracking-wider font-semibold mb-4">
            Services
          </h4>
          <ul className="space-y-2.5 text-zinc-550 dark:text-zinc-400 text-xs">
            <li>
              <Link href="/properties?type=buy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Property Sales
              </Link>
            </li>
            <li>
              <Link href="/services#airbnb" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Airbnb Management
              </Link>
            </li>
            <li>
              <Link href="/services#property-management" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Property Management
              </Link>
            </li>
            <li>
              <Link href="/services#advisory" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Investment Advisory
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-zinc-800 dark:text-zinc-200 text-xs uppercase tracking-wider font-semibold mb-4">
            Portals
          </h4>
          <ul className="space-y-2.5 text-zinc-550 dark:text-zinc-400 text-xs">
            <li>
              <Link href="/properties" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Bijou Properties
              </Link>
            </li>
            <li>
              <Link href="/living" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Bijou Living
              </Link>
            </li>
            <li>
              <Link href="/insights" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Market Insights
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                Support Form
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-4">
          <h4 className="text-zinc-800 dark:text-zinc-200 text-xs uppercase tracking-wider font-semibold mb-2">
            The Newsletter
          </h4>
          <p className="text-zinc-550 dark:text-zinc-400 text-[11px] font-light leading-relaxed">
            Subscribe to receive exclusive off-market listings, weekly market reports, and property insights.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2.5">
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 rounded-full px-4 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#c5a981] hover:text-[#B3966E] transition-colors p-1"
                aria-label="Subscribe"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[10px] text-green-600">
                Thank you! You have subscribed to Bijou Insights.
              </p>
            )}
          </form>
          <div className="text-[10px] space-y-1.5 text-zinc-550 dark:text-zinc-400 pt-1">
            <div className="flex items-start gap-1.5">
              <MapPin className="h-3.5 w-3.5 mt-0.5 text-[#c5a981] shrink-0" />
              <span>Cantonments Road, Cantonments, Accra, Ghana</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#c5a981] shrink-0" />
              <span>+233 50 123 4567</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#c5a981] shrink-0" />
              <span>concierge@bijouliving.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto px-6 border-t border-zinc-200/50 dark:border-zinc-800/40 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-zinc-500 dark:text-zinc-500 uppercase tracking-wider font-semibold">
        <p>&copy; {new Date().getFullYear()} Bijou Real Estate. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-zinc-650 dark:hover:text-zinc-350 transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-zinc-650 dark:hover:text-zinc-350 transition-colors">
            Terms
          </Link>
          <Link href="/sitemap" className="hover:text-zinc-650 dark:hover:text-zinc-350 transition-colors">
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
}
