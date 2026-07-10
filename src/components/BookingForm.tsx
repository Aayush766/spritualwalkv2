"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Home } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import bypasses Next SSR execution layer for browser-only code
const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#F5EDE0]/40 flex items-center justify-center font-mono text-xs text-[#807664]">
      Assembling Geographic Matrix...
    </div>
  ),
});

const fieldClass =
  "w-full bg-transparent border-b border-[#EADFC9] focus:border-[#BA9444] outline-none py-3 text-[#1C1A17] placeholder:text-[#807664]/50 transition-colors duration-300 text-sm font-sans font-light";

const pathLocations = [
  { day: "01", name: "Delhi", coords: [28.6139, 77.2090] as [number, number] },
  { day: "02", name: "Bodh Gaya", coords: [24.6961, 84.9913] as [number, number] },
  { day: "04", name: "Rajgir", coords: [25.0300, 85.4192] as [number, number] },
  { day: "05", name: "Nalanda", coords: [25.1311, 85.4449] as [number, number] },
  { day: "06", name: "Vaishali", coords: [25.9892, 85.1256] as [number, number] },
  { day: "07", name: "Kushinagar", coords: [26.7394, 83.8906] as [number, number] },
  { day: "08", name: "Lumbini", coords: [27.4831, 83.2758] as [number, number] },
  { day: "10", name: "Sarnath", coords: [25.3762, 83.0227] as [number, number] },
  { day: "11", name: "Varanasi", coords: [25.3176, 83.0062] as [number, number] },
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [activeStation, setActiveStation] = useState<typeof pathLocations[number] | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const polylinePositions = pathLocations.map((loc) => loc.coords);

  return (
    <section id="booking" className="relative bg-[#FAF8F5] text-[#1C1A17] py-24 md:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col border-b border-[#EADFC9] pb-10 mb-16 md:mb-24">
          <p className="text-xs font-mono text-[#807664] uppercase tracking-widest mb-3">
            Begin Your Pilgrimage
          </p>
          <h2 className="text-4xl md:text-6xl font-serif font-extralight tracking-tight leading-[1.1] text-[#12110F]">
            Reserve Your Space in <br />
            <span className="italic font-normal bg-gradient-to-r from-[#70541C] via-[#BA9444] to-[#70541C] bg-clip-text text-transparent">
              Continuous Flow.
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: FORM */}
          <div className="lg:col-span-5 w-full">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 border border-[#EADFC9] rounded-xl bg-[#FCFAF7] shadow-sm"
              >
                <p className="font-serif italic text-2xl text-[#12110F] mb-3">Thank you</p>
                <p className="text-sm font-sans font-light text-[#514B41] max-w-sm mx-auto">
                  Your journey request has been recorded. Our specialist concierge will be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 bg-[#FCFAF7] border border-[#EADFC9] rounded-xl p-6 md:p-8 shadow-[0_35px_70px_-30px_rgba(112,84,28,0.04)]">
                <div className="border-b border-[#EADFC9]/50 pb-3">
                  <h3 className="font-serif text-lg text-[#12110F] font-normal">Registration Manifest</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
                  <input required placeholder="Full Name" className={fieldClass} />
                  <input required placeholder="Country of Origin" className={fieldClass} />
                  <input required type="email" placeholder="Email Address" className={fieldClass} />
                  <input required type="tel" placeholder="Phone Number" className={fieldClass} />
                  
                  <div className="relative flex items-center">
                    <Users size={14} className="absolute right-2 text-[#807664]/60 pointer-events-none" />
                    <input required type="number" min={1} placeholder="Guests" className={fieldClass} />
                  </div>

                  <div className="relative flex items-center">
                    <Calendar size={14} className="absolute right-2 text-[#807664]/60 pointer-events-none" />
                    <input required type="date" className={fieldClass} />
                  </div>

                  <div className="relative flex items-center sm:col-span-2">
                    <Home size={14} className="absolute right-2 text-[#807664]/60 pointer-events-none" />
                    <select required defaultValue="" className={`${fieldClass} appearance-none cursor-pointer pr-8`}>
                      <option value="" disabled>Preferred Room Type</option>
                      <option>Deluxe Room</option>
                      <option>Luxury Suite</option>
                      <option>Private Villa</option>
                    </select>
                  </div>

                  <textarea placeholder="Special Requests or Accommodations" rows={3} className={`${fieldClass} sm:col-span-2 resize-none`} />
                </div>

                <button type="submit" className="w-full bg-[#12110F] text-[#FAF8F5] font-mono text-xs tracking-widest uppercase py-4 rounded-lg hover:bg-[#BA9444] transition-colors duration-500 font-medium">
                  Initiate Booking Request
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: REAL MAP (DYNAMISED) */}
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-32">
            <div className="w-full aspect-[4/3] rounded-xl border border-[#EADFC9] bg-[#FCFAF7] shadow-sm relative overflow-hidden z-20">
              <MapComponent 
                pathLocations={pathLocations}
                activeStation={activeStation}
                polylinePositions={polylinePositions}
              />

              <div className="absolute bottom-4 left-4 z-[1000] bg-[#FCFAF7]/95 backdrop-blur-sm border border-[#EADFC9] px-4 py-2.5 rounded-lg pointer-events-none shadow-sm">
                <span className="text-[9px] font-mono tracking-widest text-[#807664] block uppercase">Active Alignment Track</span>
                <span className="font-serif italic text-sm text-[#BA9444] block">
                  {activeStation ? `${activeStation.name} (Day ${activeStation.day})` : "Hover grid below to scan tracks"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {pathLocations.map((loc) => (
                <div
                  key={loc.name}
                  onMouseEnter={() => setActiveStation(loc)}
                  onMouseLeave={() => setActiveStation(null)}
                  className={`border rounded-lg p-2.5 transition-all duration-300 cursor-crosshair text-center ${
                    activeStation?.name === loc.name 
                      ? "border-[#BA9444] bg-white shadow-sm scale-[1.02]" 
                      : "border-[#EADFC9]/50 bg-[#FCFAF7]/60"
                  }`}
                >
                  <span className="block font-mono text-[9px] text-[#927334] font-bold">DAY {loc.day}</span>
                  <span className="block font-serif text-xs text-[#12110F] mt-0.5 truncate">{loc.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}