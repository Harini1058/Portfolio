/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const socialItems = [
    { icon: <Mail className="w-4 h-4" />, href: "mailto:harini24721@gmail.com", label: "Email" },
    { icon: <Linkedin className="w-4 h-4" />, href: "https://www.linkedin.com/in/harini-g-78151237a", label: "LinkedIn" },
    { icon: <Github className="w-4 h-4" />, href: "https://github.com/Harini1058", label: "GitHub" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-brand-line"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="font-serif text-2xl font-bold tracking-tight">
            HG<span className="text-sm font-sans font-light opacity-50 ml-1">.</span>
          </a>
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="text-xs uppercase tracking-widest hover:opacity-50 transition-opacity"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 pr-4 border-r border-brand-line">
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black hover:text-white transition-all duration-300"
                aria-label={item.label}
              >
                {item.icon}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="text-[10px] uppercase tracking-widest bg-black text-white px-5 py-2.5 rounded-full hover:bg-white hover:text-black border border-black transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
