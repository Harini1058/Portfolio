/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Section Label */}
          <div className="lg:col-span-3">
            <div className="sticky top-32">
              <span className="text-xs uppercase tracking-[0.5em] font-medium text-brand-muted mb-4 block">
                01 / About
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
                The <span className="italic font-normal">Vision</span>
              </h2>
              <div className="w-12 h-1 bg-black"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-xs font-mono opacity-30">01.</span>
                  Career Goal
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  To become an expert Data Scientist by developing strong analytical, machine learning, and problem-solving skills. My goal is to create innovative data-driven solutions that solve real-world challenges.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-xs font-mono opacity-30">02.</span>
                  Current Focus
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  Currently focused on developing independent web applications and apps. I'm bridgeing the gap between data science and frontend engineering to create holistic user experiences.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-8 md:p-12 bg-white border border-brand-line rounded-[2rem] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8">
                <blockquote className="text-6xl font-serif opacity-5 leading-none">"</blockquote>
              </div>
              <h4 className="text-2xl font-serif italic mb-6">"Data is the new oil, and analytics is the engine."</h4>
              <p className="text-lg font-light text-brand-muted leading-relaxed">
                As a First-year B.Tech student at Saveetha Engineering College, I am deeply passionate about the intersection of human behavior and computational intelligence. My journey is about more than just numbers; it's about finding the stories they tell.
              </p>
            </motion.div>

            <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                { label: "Interest", value: "Web Development" },
                { label: "Focus", value: "Data Science" },
                { label: "Expertise", value: "Analysis" },
              ].map((item, idx) => (
                <div key={idx} className="border-t border-brand-line pt-6">
                  <span className="text-[10px] uppercase tracking-widest text-brand-muted mb-2 block">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
