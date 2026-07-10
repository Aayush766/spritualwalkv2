"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function MonolithicHero() {
  const luxuryEase = [0.16, 1, 0.3, 1]; // Creamy, slow-decelerating cinematic curve

  return (
    <section className="relative min-h-screen w-full bg-[#090A0B] text-white flex flex-col justify-between overflow-hidden selection:bg-gold-soft selection:text-black">
      
      {/* Background Hero Asset - Set deep back with immersive vignette */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: luxuryEase }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/mahabodhi-1.jpg"
            alt="Mahabodhi Temple spires"
            fill
            priority
            className="object-cover object-center brightness-[0.35] contrast-[1.05]"
            sizes="100vw"
          />
        </motion.div>
        {/* Soft atmospheric gradient shielding */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0B]/60 via-transparent to-transparent" />
      </div>

      {/* TOP RETAINER: Structural Architectural Frame */}
      <div className="relative z-20 w-full px-6 md:px-16 pt-8 flex justify-between items-center border-b border-white/5 pb-6 mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{ duration: 1.2, ease: luxuryEase }}
          className="text-[9px] tracking-[0.5em] uppercase text-neutral-400 font-light"
        >
          {/* The Sacred Monograph / Sanctuary */}
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: luxuryEase, delay: 0.15 }}
          className="text-xs font-serif italic text-gold-soft/80 tracking-wide"
        >
          {/* Passages Scheduled for Autumn &amp; Winter 2026 */}
        </motion.div>
      </div>

      {/* CORE EXPERIENTIAL CANVAS AREA */}
      <div className="relative z-10 w-full max-w-[1700px] mx-auto my-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-12 lg:pt-0">
        
        {/* LEFT RUNWAY: Structural Vertical Typography (4 Columns) */}
        <div className="lg:col-span-4 self-start lg:self-center hidden lg:block select-none pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.2 }}
            className="flex flex-col border-l border-white/10 pl-6"
          >
            <span className="text-[10px] tracking-[0.6em] uppercase text-neutral-300 mb-2 block">01 / ORIGIN</span>
            <h2 className="font-serif text-[4rem] xl:text-[5rem] font-light tracking-tighter text-gold-soft/40 leading-none uppercase">
              Bodh <br /> Gaya
            </h2>
            <h2 className="font-serif text-[4rem] xl:text-[5rem] font-extralight tracking-tighter text-gold-soft/50 leading-none uppercase mt-2">
              Sarnath
            </h2>
          </motion.div>
        </div>

        {/* RIGHT RUNWAY: Overlapping Translucent Detail Block (8 Columns) */}
        <div className="lg:col-span-8 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.4 }}
            className="w-full max-w-[680px] bg-white/[0.02] backdrop-blur-[16px] border border-white/10 p-8 sm:p-14 shadow-2xl relative"
          >
            {/* Fine Minimalist Border Accents on the Box Corner */}
            <div className="absolute top-0 left-0 w-3 h-[1px] bg-gold-soft/50" />
            <div className="absolute top-0 left-0 h-3 w-[1px] bg-gold-soft/50" />

            <span className="text-gold-soft text-[10px] font-semibold tracking-[0.5em] uppercase mb-6 block">
              A Premium Pilgrimage &amp; Refuge
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light leading-[1.1] tracking-tight text-white mb-6">
              Walk in the Footsteps <br />
              of the <span className="italic text-gold-soft font-normal font-serif">Buddha</span>
            </h1>

            <p className="text-neutral-300 font-sans font-light text-sm md:text-base leading-relaxed tracking-wide max-w-xl mb-10 opacity-90">
              An extraordinarily rare, fully managed 12-day sanctuary exploration through Bihar &amp; Uttar Pradesh. Live comfortably in curated elite retreats while accessing profound spaces of historical meditation and internal restoration.
            </p>

            {/* Premium Dynamic Action Elements */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
              <a 
                href="/booking" 
                className="px-8 py-4 bg-gold-soft text-[#090A0B] text-center font-medium text-xs tracking-[0.3em] uppercase hover:bg-white transition-all duration-500 shadow-lg shadow-black/40 rounded-none group relative overflow-hidden"
              >
                <span className="relative z-10">Request Safe Passage</span>
              </a>

              <a 
                href="/journey" 
                className="px-8 py-4 border border-white/10 text-white backdrop-blur-sm hover:border-gold-soft hover:text-gold-soft text-center font-medium text-xs tracking-[0.3em] uppercase transition-all duration-500 rounded-none bg-white/[0.01] flex items-center justify-center gap-2"
              >
                The Lookbook Archive
              </a>
            </div>
          </motion.div>
        </div>

      </div>

      {/* BOTTOM RUNWAY: Fine Precision Informational Matrix */}
      <div className="relative z-20 w-full px-6 md:px-16 pb-8 border-t border-white/5 hidden md:grid grid-cols-4 gap-8 text-neutral-400">
        <div className="pt-4">
          <span className="block text-[8px] tracking-[0.3em] uppercase text-neutral-500 mb-1">Spatial Path</span>
          <span className="text-xs font-serif text-white/90 font-light">12 Days · India Outer Circuit</span>
        </div>
        <div className="pt-4">
          <span className="block text-[8px] tracking-[0.3em] uppercase text-neutral-500 mb-1">Curation Tier</span>
          <span className="text-xs font-serif text-white/90 font-light">Ultra-Exclusive Private Enclave</span>
        </div>
        <div className="pt-4">
          <span className="block text-[8px] tracking-[0.3em] uppercase text-neutral-500 mb-1">Capacity allocation</span>
          <span className="text-xs font-serif text-white/90 font-light">Limited to 8 Commemorative Seats</span>
        </div>
        <div className="pt-4 flex justify-end items-end">
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-3 text-neutral-500 hover:text-gold-soft transition-colors duration-300 cursor-pointer"
          >
            <span className="text-[9px] tracking-[0.25em] uppercase font-light">Descend Below</span>
            <ArrowDown size={12} className="stroke-[1.5]" />
          </motion.div>
        </div>
      </div>

    </section>
  );
}