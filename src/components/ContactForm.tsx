"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, Building2, User, Key, Users, CheckCircle2, 
  MapPin, Phone, Mail, Clock, ArrowRight 
} from "lucide-react";

const tabs = [
  { id: "viewing", name: "Schedule Viewing", icon: Calendar },
  { id: "consultation", name: "Book Consultation", icon: Building2 },
  { id: "list-property", name: "List My Property", icon: Key },
  { id: "host", name: "Become Host", icon: User },
  { id: "partner", name: "Partner With Us", icon: Users },
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeTab = searchParams.get("tab") || "viewing";
  const [submitted, setSubmitted] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    details: "",
    propertyType: "residential",
    budget: "$250k - $500k",
    date: "",
    time: "",
  });

  const handleTabClick = (tabId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tabId);
    router.push(`/contact?${params.toString()}`, { scroll: false });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        location: "",
        details: "",
        propertyType: "residential",
        budget: "$250k - $500k",
        date: "",
        time: "",
      });
    }, 5500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 text-[#122221] dark:text-[#F4F7F6]">
      
      {/* Title */}
      <div className="space-y-3 text-center max-w-xl mx-auto mb-10">
        <span className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Contact Support</span>
        <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-zinc-900 dark:text-white tracking-tight">Work With Bijou</h1>
        <p className="text-zinc-550 dark:text-zinc-400 text-xs font-light leading-relaxed">
          Submit your parameters below. A local partner or concierge advisor will respond to your file within 4 business hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tabs Indicator Panel */}
          <div className="flex flex-wrap gap-2 border-b border-zinc-200/60 dark:border-zinc-800/40 pb-5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-[#FCECEF] dark:bg-[#E04F5F]/15 text-[#E04F5F]"
                      : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/65 text-zinc-550 dark:text-zinc-455 hover:text-zinc-850 dark:hover:text-zinc-150"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Form Content */}
          <div className="bg-white dark:bg-[#121212] p-6 md:p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm transition-colors duration-300">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4 max-w-md mx-auto"
                >
                  <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto animate-pulse" />
                  <h3 className="text-zinc-900 dark:text-white text-lg font-bold">Submission Received</h3>
                  <p className="text-zinc-500 dark:text-zinc-455 text-sm font-light leading-relaxed">
                    Thank you for submitting your parameters to Bijou. Your file has been routed to our Cantonments advisory suite. An officer will email you shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Your Full Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Kwame Mensah"
                        className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="kwame@mensah.com"
                        className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-455 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+233 50 123 4567"
                        className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                      />
                    </div>

                    {/* Conditional fields based on Tab */}
                    {activeTab === "viewing" && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Target Location / Property</label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          placeholder="e.g. The Gold Horizon Villa"
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                    )}

                    {activeTab === "consultation" && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Consultation Subject</label>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleInputChange}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-250 focus:outline-none focus:border-[#c5a981] transition-colors"
                        >
                          <option value="investment">Investment Advisory</option>
                          <option value="developer">Developer Marketing</option>
                          <option value="living">Short-term Airbnb Setup</option>
                          <option value="relocation">Corporate Relocation</option>
                        </select>
                      </div>
                    )}

                    {activeTab === "list-property" && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Estimated Property Value</label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-250 focus:outline-none focus:border-[#c5a981] transition-colors"
                        >
                          <option>$100k - $300k</option>
                          <option>$300k - $750k</option>
                          <option>$750k - $1.5M</option>
                          <option>$1.5M+</option>
                        </select>
                      </div>
                    )}

                    {activeTab === "host" && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Property Location</label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          placeholder="e.g. Airport Residential, Accra"
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                    )}

                    {activeTab === "partner" && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Partnership Type</label>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleInputChange}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-850 dark:text-zinc-250 focus:outline-none focus:border-[#c5a981] transition-colors"
                        >
                          <option value="agency">Real Estate Agency Collaboration</option>
                          <option value="media">Media & Marketing Project</option>
                          <option value="construction">Joint Construction Venture</option>
                          <option value="supplier">Vendor Supply Pool</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Date and Time selectors for Viewings */}
                  {activeTab === "viewing" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Preferred Tour Date</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">Tour Time Slot</label>
                        <input
                          type="time"
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#c5a981] transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {/* Textarea detail */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold block">
                      {activeTab === "viewing" && "Specific viewing requirements / questions"}
                      {activeTab === "consultation" && "Consultation goals / notes"}
                      {activeTab === "list-property" && "Brief property specs (bedrooms, condition, location)"}
                      {activeTab === "host" && "Number of rooms & current property status"}
                      {activeTab === "partner" && "Company bio & partnership proposal overview"}
                    </label>
                    <textarea
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleInputChange}
                      placeholder="Share details so we can assign the best advisor..."
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-xl px-3 py-2.5 text-xs text-zinc-805 dark:text-zinc-200 placeholder-zinc-450 dark:placeholder-zinc-500 focus:outline-none focus:border-[#c5a981] resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#E04F5F] hover:bg-[#C13F4F] text-white text-xs uppercase tracking-wider font-bold rounded-full transition-all flex items-center justify-center gap-2 group ml-auto shadow-sm"
                  >
                    Submit Parameters
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column (4 Columns) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Main Offices */}
          <div className="bg-white dark:bg-[#121212] p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm space-y-6 transition-colors duration-300">
            <h3 className="text-zinc-900 dark:text-white font-bold text-base border-b border-zinc-100 dark:border-zinc-800/60 pb-3 font-serif">Cantonments HQ</h3>
            
            <div className="space-y-4 text-xs font-medium text-zinc-550 dark:text-zinc-400">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-[#c5a981] shrink-0" />
                <div>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold block text-xs mb-0.5">Office Address</span>
                  <span>Cantonments Road, Cantonments, Accra, Ghana</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Phone className="h-5 w-5 text-[#c5a981] shrink-0" />
                <div>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold block text-xs mb-0.5">Hotline Coordinator</span>
                  <span>+233 50 123 4567</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-[#c5a981] shrink-0" />
                <div>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold block text-xs mb-0.5">Advisory Desk</span>
                  <span>concierge@bijouliving.com</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-[#c5a981] shrink-0" />
                <div>
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold block text-xs mb-0.5">Response Time</span>
                  <span>Typically within 4 business hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
