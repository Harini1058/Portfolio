/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-accent)_1px,_transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Side Labels */}
        <div className="hidden lg:flex flex-col gap-12 col-span-1 border-l border-brand-line pl-6">
          <div className="vertical-rl transform rotate-180 text-[10px] uppercase tracking-[0.3em] font-medium opacity-40">
            Portfolio 2026
          </div>
          <div className="vertical-rl transform rotate-180 text-[10px] uppercase tracking-[0.3em] font-medium opacity-40">
            Based in Chennai
          </div>
        </div>

        {/* Center Content */}
        <div className="col-span-12 lg:col-span-10 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.4em] font-medium text-brand-muted mb-6 block">
              AI / DS Student
            </span>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight mb-8">
              HARINI <span className="italic font-normal">G</span>
            </h1>
            <p className="max-w-2xl text-lg md:text-xl font-light text-brand-muted leading-relaxed mb-12">
              Building AI products & modern digital experiences. Focused on transforming complex data into actionable insights and beautiful interfaces.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row items-center gap-12"
          >
            {/* Profile Frame */}
            <div className="relative group">
              <div className="absolute -inset-4 border border-brand-line rounded-[2rem] transition-transform duration-700 group-hover:scale-105"></div>
              <div className="w-48 h-64 md:w-56 md:h-72 bg-neutral-100 rounded-[1.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-6xl font-serif text-neutral-400">
                  HG
                </div>
                {/* Image Placeholder - User can replace with actual src */}
                {/* <img src="/profile.jpg" className="w-full h-full object-cover" /> */}
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white border border-brand-line p-4 rounded-full shadow-sm">
                <div className="w-6 h-6 border-b-2 border-r-2 border-black rotate-45 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"></div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-brand-line"></div>
                <span className="text-xs uppercase tracking-widest font-medium">B.Tech AI / DS</span>
              </div>
              <p className="text-sm text-brand-muted max-w-xs">
                Currently pursuing B.Tech in Artificial Intelligence and Data Science at Saveetha Engineering College.
              </p>
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-black text-white rounded-full text-xs uppercase tracking-widest transition-colors hover:bg-neutral-800"
                >
                  View Work
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40">Scroll</span>
          <ArrowDown className="w-4 h-4 opacity-40" />
        </motion.div>
      </div>
    </section>
  );
}
