"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { wellnessSchedule } from "@/data/content";

export default function WellnessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Dynamic scroll tracking purely for the center connector track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section
      ref={containerRef}
      id="wellness"
      className="relative bg-[#12110F] text-[#FAF8F5] selection:bg-[#E2B755]/15 py-24 md:py-36 overflow-hidden"
    >
      {/* LUXURY RADIANT GRADIENT GLOWS */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square bg-[radial-gradient(circle_at_center,#70541C_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square bg-[radial-gradient(circle_at_center,#BA9444_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* REFINED ESSENTIAL HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EADFC9]/10 pb-12 mb-24 md:mb-32 gap-6">
          <div>
            <p className="text-xs font-mono text-[#807664] uppercase tracking-widest mb-3">
              A Rhythm for the Soul
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-extralight tracking-tight leading-[1.1] text-white">
              Daily Wellness <br />
              <span className="italic font-normal bg-gradient-to-r from-[#E2B755] via-[#BA9444] to-[#E2B755] bg-clip-text text-transparent">
                Ritual & Flow.
              </span>
            </h2>
          </div>
          <div>
            <p className="text-xs font-mono text-[#807664] uppercase tracking-widest">
              Chronological Matrix
            </p>
          </div>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className="relative space-y-16 md:space-y-24">
          
          {/* 
            THE CENTRAL CONNECTING LINE 
            - Left-aligned on mobile, perfectly centered on desktop (md:left-1/2)
          */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[1px] bg-[#EADFC9]/15 -translate-x-1/2 z-0">
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute inset-0 bg-gradient-to-b from-[#E2B755] via-[#BA9444] to-[#866526]"
            />
          </div>

          {wellnessSchedule.map((item, i) => {
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 40, damping: 20 }}
                className={`relative grid md:grid-cols-2 gap-8 md:gap-20 items-start z-10 ${
                  isEven ? "" : "md:[direction:rtl]"
                }`}
              >
                {/* 
                  THE HUB DOT
                  - Locked straight onto the center line track
                */}
                <div className="absolute left-4 md:left-1/2 top-2 md:top-3 w-3 h-3 rounded-full border border-[#BA9444]/60 bg-[#12110F] -translate-x-1/2 z-20 flex items-center justify-center transition-all duration-500 group-hover:border-[#E2B755] group-hover:scale-110">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#BA9444]" />
                </div>

                {/* SCHEDULING DETAILS CONTENT CARD */}
                <div className="pl-10 md:pl-0 [direction:ltr] space-y-2 group">
                  <div className="flex items-baseline gap-3">
                    {/* TIME STAMP */}
                    <span className="font-mono text-xs tracking-wider text-[#BA9444] font-medium transition-colors duration-300 group-hover:text-[#E2B755]">
                      {item.time}
                    </span>
                    <span className="text-[#807664]/40 text-xs">—</span>
                    
                    <h3 className="font-serif text-lg md:text-xl font-normal tracking-wide text-white transition-colors duration-300 group-hover:text-[#E2B755]">
                      {item.activity}
                    </h3>
                  </div>
                  
                  <p className="text-[#807664] font-sans font-light text-sm leading-relaxed max-w-xl group-hover:text-[#FAF8F5]/80 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>

                {/* Empty block to fill the opposite grid column on desktop */}
                <div className="hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}