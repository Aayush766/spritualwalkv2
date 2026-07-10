"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { journeyDays } from "@/data/content";

export default function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking for the continuous vertical center timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section
      ref={containerRef}
      id="journey"
      className="relative bg-[#FAF8F5] text-[#1C1A17] selection:bg-[#E2B755]/15 py-24 md:py-36 overflow-hidden"
    >
      {/* BACKGROUND GRAPHIC LINES (From reference styling) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="max-w-6xl mx-auto h-full w-full border-x border-[#EADFC9]/50 grid grid-cols-3 gap-8 px-6">
          <div className="border-r border-[#EADFC9]/30 h-full" />
          <div className="border-r border-[#EADFC9]/30 h-full" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* REFACTORED HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EADFC9] pb-12 mb-24 md:mb-32 gap-6">
          <div>
            <p className="text-xs font-mono text-[#807664] uppercase tracking-widest mb-3">
              The Full Itinerary
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-extralight tracking-tight leading-[1.1] text-[#12110F]">
              A 12 Day <br />
              <span className="italic font-normal bg-gradient-to-r from-[#70541C] via-[#BA9444] to-[#70541C] bg-clip-text text-transparent">
                Sacred Journey.
              </span>
            </h2>
          </div>
          <div>
            <p className="text-xs font-mono text-[#807664] uppercase tracking-widest">
              Sequential Timeline Matrix
            </p>
          </div>
        </div>

        {/* TIMELINE TRACK WRAPPER */}
        <div className="relative space-y-24 md:space-y-36">
          {/* Central Vertical Connecting Line (Hidden on small mobile view for better layout) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#EADFC9]/60 -translate-x-1/2 z-0">
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute inset-0 bg-gradient-to-b from-[#E2B755] to-[#BA9444]"
            />
          </div>

          {journeyDays.map((d, i) => {
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 40, damping: 20 }}
                className={`relative grid md:grid-cols-2 gap-10 md:gap-20 items-center z-10 ${
                  isEven ? "" : "md:[direction:rtl]"
                }`}
              >
                {/* TIMELINE HUB INDICATION NODE */}
                <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 w-4 h-4 rounded-full border-2 border-[#BA9444] bg-[#FCFAF7] -translate-x-1/2 -translate-y-1/2 z-20 shadow-sm hidden sm:block" />

                {/* MEDIA FRAME */}
                <div className="relative pl-10 md:pl-0 h-64 md:h-96 rounded-xl overflow-hidden group [direction:ltr] bg-[#EADFC9]/30 shadow-md">
                  <div className="absolute inset-0 border border-white/40 z-20 pointer-events-none rounded-xl" />
                  <Image
                    src={destImage(d.location)}
                    alt={d.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-[0.16,1,0.3,1]"
                    sizes="(max-w-1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#70541C]/15 via-transparent to-transparent pointer-events-none z-10" />

                  {/* DAY FLOATING BADGE */}
                  <div className="absolute top-5 left-5 md:left-auto md:right-5 bg-[#FCFAF7]/90 backdrop-blur-sm px-4 py-1.5 rounded-md border border-[#EADFC9]/60 shadow-sm z-20">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#927334] font-bold">
                      Day {String(d.day).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* TEXT DETAILS SECTION */}
                <div className="pl-10 md:pl-0 [direction:ltr] space-y-4">
                  <div>
                    <span className="text-[11px] font-sans font-medium tracking-wide text-[#927334] block uppercase">
                      {d.location}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-normal tracking-tight mt-1 bg-gradient-to-r from-[#E2B755] via-[#BA9444] to-[#866526] bg-clip-text text-transparent">
                      {d.title}
                    </h3>
                  </div>

                  <p className="text-[#514B41] font-sans font-light text-sm leading-relaxed tracking-wide">
                    {d.description}
                  </p>

                  {/* ACTIVITIES LIST AS REWORKED HIGHLIGHT BADGES */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {d.activities.map((a) => (
                      <span
                        key={a}
                        className="text-[10px] font-mono tracking-wider uppercase bg-[#F5EDE0] text-[#635A4B] px-3 py-1.5 rounded-md border border-[#E4D7BE]/40 font-medium"
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  {/* STAY INFORMATION FOOTER */}
                  <div className="pt-2 border-t border-[#EADFC9]/60">
                    <p className="font-mono text-[10px] uppercase text-[#807664] tracking-wider">
                      Accommodations: <span className="font-sans font-normal text-[#514B41] lowercase italic mix-blend-multiply ml-1">{d.stay}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function destImage(location: string) {
  const map: Record<string, string> = {
    Delhi: "/images/mahabodhi-2.jpg",
    "Bodh Gaya": "/images/mahabodhi-1.jpg",
    Rajgir: "/images/bodhitree.jpg",
    Nalanda: "/images/mahabodhi-2.jpg",
    Vaishali: "/images/mahabodhi-1.jpg",
    Kushinagar: "/images/bodhitree.jpg",
    Lumbini: "/images/mahabodhi-2.jpg",
    Sarnath: "/images/mahabodhi-1.jpg",
    Varanasi: "/images/mahabodhi-2.jpg",
    "Varanasi / Delhi": "/images/mahabodhi-1.jpg",
  };
  return map[location] || "/images/mahabodhi-1.jpg";
}