/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const SkillCircle = ({ name, percentage, delay = 0 }: { name: string, percentage: number, delay?: number }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="flex flex-col items-center gap-6"
    >
      <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
        {/* Shadow Circle */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="fill-none stroke-brand-line"
            strokeWidth="2"
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r={radius}
            className="fill-none stroke-black"
            strokeWidth="3"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl md:text-3xl font-serif italic">{percentage}%</span>
        </div>
      </div>
      <div className="text-center">
        <h4 className="text-xs uppercase tracking-[0.3em] font-medium mb-1">{name}</h4>
        <div className="w-4 h-[1px] bg-black/20 mx-auto"></div>
      </div>
    </motion.div>
  );
};

export default function Skills() {
  const skills = [
    { name: "Python", percentage: 80 },
    { name: "HTML", percentage: 75 },
    { name: "CSS", percentage: 70 },
    { name: "SQL", percentage: 65 },
    { name: "React", percentage: 60 },
  ];

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-xs uppercase tracking-[0.5em] font-medium text-brand-muted mb-4 block">
            02 / Expertise
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Technical <span className="italic font-normal">Toolkit</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 justify-center">
          {skills.map((skill, idx) => (
            <SkillCircle
              key={skill.name}
              name={skill.name}
              percentage={skill.percentage}
              delay={idx * 0.1}
            />
          ))}
        </div>

        {/* Tags Section */}
        <div className="mt-32 flex flex-wrap justify-center gap-4">
          {["Data Science", "Machine Learning", "Web Development", "UI Design", "Analytical Research", "App Development"].map((tag, idx) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="px-6 py-2 border border-brand-line rounded-full text-[10px] uppercase tracking-widest font-medium hover:bg-black hover:text-white transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
