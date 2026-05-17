"use client";

import { ExternalLink, Link as LinkIcon } from "lucide-react";
import { motion } from "framer-motion"; // Import framer motion

export default function FeatureShown() {
  return (
    <section className="relative py-20 overflow-hidden bg-[#050505]">
      {/* Background UI Glow - Keeping your #241337 theme */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#241337] rounded-full blur-[140px] opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl min-w-[350px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Side: Content aligned with LinkSense AI Project */}
        <div className="space-y-8 px-6">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]"
          >
            One repository. <br />
            <span className="text-zinc-500">Endless intelligence.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg text-zinc-400 font-normal leading-relaxed"
          >
            <p>
              Social platforms bury your best content in endless scrolls. You
              are trying to keep track of that viral thread, an insightful
              YouTube breakdown, or a resourceful tweet—all scattered across the
              web.
            </p>

            <p>
              Most tools just save a list of bookmarks and forget about them.
            </p>

            <p className="text-zinc-200 font-medium">
              LinkSense gives you a{" "}
              <span className="text-white border-b border-emerald-500/50">
                Digital Brain
              </span>{" "}
              that does not just store links; it categorizes, indexes, and makes
              your entire digital history instantly searchable through AI.
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 hover:bg-emerald-600 text-[#052e2a] px-8 py-4 rounded-xl text-base font-bold transition-all shadow-lg shadow-emerald-500/10"
          >
            Build Your Brain Vault
          </motion.button>
        </div>

        {/* Right Side: Visual Representation of the Digital Brain */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center items-center"
        >
          {/* Floating decorative elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/5 rounded-3xl blur-xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#241337]/30 rounded-3xl blur-2xl" />

          {/* Phone-like Mockup Container */}
          <div className="w-full max-w-[400px] bg-[#0c0c0c] border border-white/5 rounded-[3rem] p-4 shadow-2xl relative">
            <div className="bg-[#12121a] rounded-[2.5rem] h-full w-full p-8 border border-white/5">
              {/* Profile/Brain Header inside mockup */}
              <div className="flex flex-col items-center mb-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-tr from-[#241337] to-emerald-500/20 rounded-full mb-4 shadow-inner flex items-center justify-center"
                >
                  <div className="w-10 h-10 bg-white/5 rounded-full blur-sm" />
                </motion.div>
                <div className="h-2 w-32 bg-zinc-800 rounded-full mb-2" />
                <div className="h-1.5 w-24 bg-zinc-900 rounded-full" />
              </div>

              {/* AI Categorized Link Slots */}
              <div className="space-y-4">
                {[
                  {
                    label: "Deep Dive: AI Trends",
                    color: "bg-purple-500/10 text-purple-300",
                  },
                  {
                    label: "Productivity Framework",
                    color: "bg-emerald-500/10 text-emerald-300",
                  },
                  {
                    label: "Design System Links",
                    color: "bg-blue-500/10 text-blue-300",
                  },
                  {
                    label: "Tech Stack Curations",
                    color: "bg-zinc-800 text-zinc-300",
                  },
                ].map((link, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{
                      x: 5,
                      backgroundColor: "rgba(255,255,255,0.05)",
                    }}
                    className={`${link.color} p-4 rounded-2xl flex justify-between items-center border border-white/5 group cursor-default transition-colors`}
                  >
                    <div className="flex items-center gap-3">
                      <LinkIcon className="w-4 h-4 opacity-50" />
                      <span className="text-sm font-bold tracking-tight">
                        {link.label}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-30 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
