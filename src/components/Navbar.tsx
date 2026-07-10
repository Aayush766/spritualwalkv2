"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LotusIcon from "./LotusIcon";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Journey", href: "/journey" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "Wellness", href: "/#wellness" },
  { label: "Gallery", href: "/gallery" },
  { label: "Director", href: "/director" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const luxuryEase = [0.16, 1, 0.3, 1];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 w-full",
        scrolled ? "pt-4 px-4 sm:px-8" : "pt-0 px-0"
      )}
    >
      {/* Outer Floating Shell container matching Hero alignment layout bounds */}
      <div
        className={cn(
          "w-full mx-auto transition-all duration-700 relative",
          scrolled
            ? "max-w-[1700px] bg-white/[0.65] backdrop-blur-[24px] border border-charcoal/5 shadow-[0_20px_50px_rgba(0,0,0,0.02)] h-16"
            : "max-w-full bg-transparent border-b border-white/5 h-24"
        )}
      >
        {/* Fine Layout Accent Notches (Injected directly from the Hero specifications) */}
        <AnimatePresence>
          {scrolled && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-0 left-0 w-2 h-[1px] bg-gold-deep/60" />
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-0 left-0 h-2 w-[1px] bg-gold-deep/60" />
            </>
          )}
        </AnimatePresence>

        <div className="w-full h-full max-w-[1700px] mx-auto px-6 md:px-16 flex items-center justify-between">
          
          {/* BRAND TEXT & IDENTITY LOGO */}
          <Link href="/" className="flex items-center gap-4 group relative z-50">
            <div className="relative flex items-center justify-center">
              <LotusIcon 
                className={cn(
                  "w-8 h-8 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:scale-110 group-hover:rotate-12",
                  scrolled ? "text-charcoal" : "text-gold-soft"
                )} 
              />
            </div>
            
            <div className="leading-tight flex flex-col justify-center">
              <div 
                className={cn(
                  "font-serif text-base tracking-[0.25em] uppercase font-light transition-colors duration-500", 
                  scrolled ? "text-charcoal" : "text-white"
                )}
              >
                Spiritual Walk
              </div>
              <div 
                className={cn(
                  "text-[8px] tracking-[0.15em] uppercase font-sans font-light mt-0.5 transition-colors duration-500", 
                  scrolled ? "text-charcoal/50" : "text-neutral-400"
                )}
              >
                Walk in the Footsteps of the Buddha
              </div>
            </div>
          </Link>

          {/* DESKTOP ROW NAVIGATION CANVAS */}
          <nav className="hidden xl:flex items-center gap-8">
            <div className="flex items-center gap-6 pr-4">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className={cn(
                    "text-[11px] font-sans font-light tracking-[0.15em] uppercase transition-all duration-500 relative py-2 group",
                    scrolled ? "text-charcoal/70 hover:text-gold-deep" : "text-neutral-300 hover:text-gold-soft"
                  )}
                >
                  <span className="relative z-10">{l.label}</span>
                  {/* High fashion understated underline alignment accent */}
                  <span className={cn(
                    "absolute bottom-0 left-1/2 w-0 h-[1px] transition-all duration-500 ease-out group-hover:w-full group-hover:left-0",
                    scrolled ? "bg-gold-deep" : "bg-gold-soft"
                  )} />
                </Link>
              ))}
            </div>

            {/* Premium action element button refactored into wireframe container */}
            <Link 
              href="/booking" 
              className={cn(
                "px-5 py-2.5 font-medium text-[10px] tracking-[0.25em] uppercase transition-all duration-500 border rounded-none relative overflow-hidden group",
                scrolled 
                  ? "bg-charcoal text-white border-charcoal hover:bg-gold-deep hover:border-gold-deep" 
                  : "bg-gold-soft text-[#090A0B] border-gold-soft hover:bg-white hover:border-white"
              )}
            >
              Reserve Passage
            </Link>
          </nav>

          {/* MOBILE BURGER ACTION TRIGGER */}
          <button
            aria-label="Toggle navigation matrix"
            className={cn(
              "xl:hidden relative z-50 p-2 transition-colors duration-500", 
              scrolled || open ? "text-charcoal" : "text-white"
            )}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} className="stroke-[1.5]" /> : <Menu size={20} className="stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* FULL EXPERIENTIAL MOBILE OVERLAY MESH */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="fixed inset-0 bg-white z-40 xl:hidden flex flex-col justify-between p-8 pt-32"
          >
            {/* Structural Background Pattern for mobile drawer */}
            <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="flex flex-col gap-4 max-w-md mx-auto w-full">
              <span className="text-[9px] font-mono tracking-[0.4em] text-charcoal/40 block mb-2">INDEX / EXPLORATION</span>
              {links.map((l, index) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.8, ease: luxuryEase }}
                >
                  <Link 
                    href={l.href} 
                    className="text-2xl font-serif font-light text-charcoal hover:text-gold-deep transition-colors duration-300 block py-1"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: luxuryEase }}
              className="w-full max-w-md mx-auto flex flex-col gap-6 border-t border-charcoal/5 pt-8"
            >
              <Link 
                href="/booking" 
                className="w-full py-4 bg-charcoal text-white text-center font-medium text-xs tracking-[0.3em] uppercase transition-colors duration-500 hover:bg-gold-deep"
                onClick={() => setOpen(false)}
              >
                Request Safe Passage
              </Link>
              <div className="text-[9px] tracking-widest text-charcoal/40 text-center uppercase font-mono">
                Passages Scheduled for Autumn &amp; Winter 2026
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}