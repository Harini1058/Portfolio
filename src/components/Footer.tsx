/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-20 px-6 border-t border-brand-line">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <a href="#" className="font-serif text-3xl font-bold tracking-tight mb-4 block">
            Harini G<span className="text-sm font-sans font-light opacity-50 ml-1">.</span>
          </a>
          <p className="text-xs uppercase tracking-widest text-brand-muted">
            AI / DS Student @ Saveetha Engineering College
          </p>
        </div>

        <div className="flex gap-8">
          {[
            { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/harini-g-78151237a" },
            { icon: <Github className="w-5 h-5" />, href: "https://github.com/Harini1058" },
            { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/harini_09_03" },
          ].map((item, idx) => (
            <a 
              key={idx} 
              href={item.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-muted hover:text-black transition-colors"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <button 
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full border border-brand-line flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
            <ArrowUp className="w-4 h-4" />
          </div>
          <span className="text-[10px] uppercase tracking-widest opacity-40 font-medium">Back to Top</span>
        </button>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-brand-line/50">
        <p className="text-[10px] uppercase tracking-widest text-brand-muted opacity-60">
          © {new Date().getFullYear()} HARINI G. All rights reserved.
        </p>
        <p className="text-[10px] uppercase tracking-widest text-brand-muted opacity-60">
          DESIGNED FOR IMPACT
        </p>
      </div>
    </footer>
  );
}
