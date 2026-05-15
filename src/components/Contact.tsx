/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.5em] font-medium text-brand-muted mb-4 block">
              04 / Contact
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-12">
              Let's <span className="italic font-normal">Connect</span>
            </h2>
            
            <div className="space-y-8">
              <a href="mailto:harini24721@gmail.com" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-line flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-muted block mb-1">Email</span>
                  <span className="text-lg font-medium">harini24721@gmail.com</span>
                </div>
              </a>

              <a href="tel:+919080159511" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-line flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-muted block mb-1">Phone</span>
                  <span className="text-lg font-medium">+91 9080159511</span>
                </div>
              </a>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-line flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-muted block mb-1">Location</span>
                  <span className="text-lg font-medium">Chennai, Tamil Nadu</span>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-brand-line">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs uppercase tracking-widest font-medium">Available for new opportunities</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-brand-line"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full bg-transparent border-b border-brand-line py-4 px-1 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full bg-transparent border-b border-brand-line py-4 px-1 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 ml-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Project Inquiry"
                    className="w-full bg-transparent border-b border-brand-line py-4 px-1 focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 ml-1">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Hello Harini, I'd like to talk about..."
                    className="w-full bg-transparent border-b border-brand-line py-4 px-1 focus:outline-none focus:border-black transition-colors resize-none"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-black text-white py-5 rounded-full uppercase tracking-[0.3em] text-[10px] font-bold flex items-center justify-center gap-3 group"
                >
                  Send Message
                  <Send className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
