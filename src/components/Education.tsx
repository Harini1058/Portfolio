/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const TimelineItem = ({ year, title, subtitle, details, idx }: { year: string, title: string, subtitle: string, details?: string, idx: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: idx * 0.1 }}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-8 pb-16 last:pb-0"
    >
      {/* Line & Dot */}
      <div className="hidden md:block absolute left-[150px] top-2 w-[1px] h-full bg-brand-line"></div>
      <div className="hidden md:block absolute left-[146px] top-2 w-2 h-2 rounded-full bg-black"></div>

      <div className="md:col-span-2">
        <span className="text-xl font-serif italic text-brand-muted">{year}</span>
      </div>

      <div className="md:col-span-1"></div>

      <div className="md:col-span-9">
        <div className="flex flex-col gap-2">
          <h4 className="text-sm uppercase tracking-widest font-bold opacity-40">{subtitle}</h4>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h3>
          {details && (
            <p className="mt-4 text-brand-muted font-light leading-relaxed max-w-2xl">
              {details}
            </p>
          )}
          {idx === 0 && (
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-neutral-100 rounded-lg">
                <span className="text-xs font-medium">CGPA: 9.2</span>
              </div>
              <div className="px-4 py-2 bg-neutral-100 rounded-lg">
                <span className="text-xs font-medium">1st Year</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function Education() {
  const data = [
    {
      year: "2024 - Ptr",
      subtitle: "B.Tech | Saveetha Engineering College",
      title: "Artificial Intelligence and Data Science",
      details: "Focused on core computational methods, statistical analysis, and machine learning foundations. Actively engaging in peer-led research and development projects."
    },
    {
      year: "2023 - 2024",
      subtitle: "Secondary Education",
      title: "High School Graduation",
      details: "Completed with a strong focus on Mathematics and Computer Science basics, laying the groundwork for engineering studies."
    }
  ];

  return (
    <section id="education" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.5em] font-medium text-brand-muted mb-4 block">
              03 / Academic
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight">
              Journey & <span className="italic font-normal">Learning</span>
            </h2>
          </div>
          <div className="md:text-right">
            <span className="text-[10px] uppercase tracking-widest opacity-40 font-medium">Continuous Evolution</span>
          </div>
        </div>

        <div className="space-y-4">
          {data.map((item, idx) => (
            <TimelineItem
              key={idx}
              {...item}
              idx={idx}
            />
          ))}
        </div>

        {/* Certifications Hint */}
        <div className="mt-40 pt-20 border-t border-brand-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h3 className="text-2xl font-serif italic">Certifications & Recognitions</h3>
              <p className="mt-4 text-sm text-brand-muted">A collection of specialized training and industry-recognized validations of my skills.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Python for Data Science - Coursera",
                  "Advanced Web Design Fundamentals",
                  "AI Ethics and Governance",
                  "Data Analysis with SQL"
                ].map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 border border-brand-line rounded-2xl hover:bg-neutral-50 transition-colors flex justify-between items-center group cursor-default"
                  >
                    <span className="text-xs uppercase tracking-wider font-medium">{cert}</span>
                    <div className="w-6 h-6 border border-brand-line rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all text-[10px]">
                      →
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
