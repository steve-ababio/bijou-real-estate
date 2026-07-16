import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertiesList from "@/components/PropertiesList";

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-24 bg-[#EFF2F1] dark:bg-[#0A0A0A] transition-colors duration-300">
        <Suspense fallback={
          <div className="min-h-[500px] flex items-center justify-center">
            <span className="text-sm tracking-widest text-[#c5a981] uppercase animate-pulse">
              Loading listings...
            </span>
          </div>
        }>
          <PropertiesList />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
