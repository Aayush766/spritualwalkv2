"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import { destinations } from "@/data/content";

export default function DestinationsVerticalStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Global progress bar tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rawProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scaleX = useSpring(rawProgress, { stiffness: 80, damping: 24 });

  return (
    <section 
      ref={containerRef} 
      id="destinations" 
      className="relative bg-[#FAF8F5] text-[#1C1A17] selection:bg-[#E2B755]/15 py-24 md:py-36"
    >
      {/* GRAPHIC BACKGROUND LINES */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="max-w-6xl mx-auto h-full w-full border-x border-[#EADFC9]/50 grid grid-cols-3 gap-8 px-6">
          <div className="border-r border-[#EADFC9]/30 h-full" />
          <div className="border-r border-[#EADFC9]/30 h-full" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* CLEAN HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EADFC9] pb-12 mb-20 md:mb-32 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-extralight tracking-tight leading-[1.1] text-[#12110F]">
              Eight Stations. <br />
              <span className="italic font-normal bg-gradient-to-r from-[#70541C] via-[#BA9444] to-[#70541C] bg-clip-text text-transparent">
                One Continuous Flow.
              </span>
            </h2>
          </div>
          <div>
            <p className="text-xs font-mono text-[#807664] uppercase tracking-widest">
              Sequential Stack Overview
            </p>
          </div>
        </div>

        {/* STACKED INTERACTIVE CONTAINER */}
        <div className="space-y-[15vh] md:space-y-[25vh]">
          {destinations.map((dest, i) => (
            <CardStackItem 
              key={dest.name} 
              dest={dest} 
              index={i} 
            />
          ))}
        </div>

        {/* FOOTER RUNWAY TRACK */}
        <div className="grid grid-cols-12 items-center gap-6 border-t border-[#EADFC9]/60 pt-10 mt-32">
          <div className="col-span-4 font-mono text-[9px] text-[#807664] tracking-widest">
            GEOGRAPHIC MATRIX
          </div>
          <div className="col-span-4 h-[1px] bg-[#EADFC9] relative overflow-hidden">
            <motion.div style={{ scaleX, transformOrigin: "left" }} className="absolute inset-0 bg-[#BA9444]" />
          </div>
          <div className="col-span-4 text-right font-mono text-[9px] text-[#927334] tracking-widest font-bold">
            COMPLETE
          </div>
        </div>

      </div>
    </section>
  );
}

interface DestProps {
  name: string;
  subtitle: string;
  image: string;
  description: string;
  highlights: string[];
}

function CardStackItem({ dest, index }: { dest: DestProps; index: number }) {
  const itemRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "start start"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const cardYShift = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <div 
      ref={itemRef} 
      className="sticky top-24 md:top-32 w-full origin-top"
    >
      <motion.div
        style={{ scale: cardScale, y: cardYShift }}
        transition={{ type: "spring", stiffness: 40, damping: 20 }}
        className="w-full bg-[#FCFAF7] border border-[#EADFC9] rounded-xl p-6 md:p-10 shadow-[0_35px_70px_-30px_rgba(112,84,28,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group relative overflow-hidden"
      >
        {/* FLOATING BACKGROUND NUMBER */}
        <div className="absolute -bottom-6 -right-4 font-serif text-[8rem] md:text-[12rem] font-bold text-[#EADFC9]/15 select-none pointer-events-none group-hover:text-[#BA9444]/10 transition-colors duration-500 leading-none z-0">
          0{index + 1}
        </div>

        {/* MEDIA FRAME */}
        <div className="lg:col-span-6 relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#EADFC9]/30 shadow-md z-10">
          <div className="absolute inset-0 border border-white/40 z-20 pointer-events-none" />
          
          <Image
            src={dest.image}
            alt={dest.name}
            fill
            priority={index < 2}
            className="object-cover scale-100 group-hover:scale-105 transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] brightness-100 contrast-[1.02]"
            sizes="(max-w-1024px) 100vw, 500px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#70541C]/15 via-transparent to-transparent pointer-events-none z-10" />
        </div>

        {/* TEXT DETAILS SECTION */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6 z-10">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-[#EADFC9]/70 pb-3">
              <div>
                <span className="text-[11px] font-sans font-medium tracking-wide text-[#927334] block">
                  Point {index + 1}
                </span>
                
                {/* VIBRANT YELLOW TO GOLD GRADIENT TEXT */}
                <h3 className="font-serif text-2xl md:text-3xl font-normal tracking-tight mt-1 bg-gradient-to-r from-[#E2B755] via-[#BA9444] to-[#866526] bg-clip-text text-transparent">
                  {dest.name}
                </h3>
              </div>
              <div className="w-8 h-8 rounded-full border border-[#EADFC9] flex items-center justify-center text-[#807664] group-hover:text-[#927334] group-hover:border-[#927334] transition-all duration-300 transform group-hover:rotate-45">
                <ArrowUpRight size={14} />
              </div>
            </div>

            <p className="font-serif italic text-xs md:text-sm text-[#807664] font-light">
              {dest.subtitle}
            </p>
            
            <p className="text-[#514B41] font-sans font-light text-sm leading-relaxed tracking-wide pt-2">
              {dest.description}
            </p>
          </div>

          {/* Highlight Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {dest.highlights.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-mono tracking-wider uppercase bg-[#F5EDE0] text-[#635A4B] px-3 py-1.5 rounded-md border border-[#E4D7BE]/40 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  );
}