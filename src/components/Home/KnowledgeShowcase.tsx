"use client";

import { LayoutGrid, Palette, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion"; // Added Motion

export default function KnowledgeShowcase() {
  return (
    <section className="relative py-20 px-6 bg-[#050505] overflow-hidden">
      {/* Top Heading Section */}
      <div className="max-w-4xl mx-auto text-center mb-24 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6 leading-tight"
        >
          Everything your digital brain <br />
          <span className="text-zinc-500">should actually do.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-zinc-500 font-medium tracking-tight"
        >
          Not just a list of bookmarks. A full AI-powered toolkit to curate and
          search your digital life.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Side: Features aligned with LinkSense */}
        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[#2dd4bf] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
              Smart Repository
            </span>
            <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Build a vault that <br /> matches your mind.
            </h3>
            <p className="mt-6 text-lg text-zinc-500 leading-relaxed font-medium">
              Create custom repositories for your social links with full control
              over AI tagging, search indexing, and content arrangement.
            </p>
          </motion.div>

          <div className="space-y-6">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-start gap-4"
            >
              <div className="mt-1 bg-[#241337] p-2 rounded-lg border border-white/5 shadow-lg">
                <BrainCircuit className="w-5 h-5 text-[#2dd4bf]" />
              </div>
              <div>
                <h4 className="text-white font-bold tracking-tight">
                  AI-Indexed Content Categories
                </h4>
                <p className="text-zinc-500 text-sm mt-1">
                  Smart sorting for Twitter threads, YouTube tutorials, and IG
                  resources.
                </p>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-start gap-4"
            >
              <div className="mt-1 bg-[#241337] p-2 rounded-lg border border-white/5 shadow-lg">
                <Palette className="w-5 h-5 text-[#2dd4bf]" />
              </div>
              <div>
                <h4 className="text-white font-bold tracking-tight">
                  Custom Themes & Visual Cues
                </h4>
                <p className="text-zinc-500 text-sm mt-1">
                  Gradients and layouts that help you visually navigate your
                  knowledge.
                </p>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-start gap-4"
            >
              <div className="mt-1 bg-[#241337] p-2 rounded-lg border border-white/5 shadow-lg">
                <LayoutGrid className="w-5 h-5 text-[#2dd4bf]" />
              </div>
              <div>
                <h4 className="text-white font-bold tracking-tight">
                  Automated Grid Arrangement
                </h4>
                <p className="text-zinc-500 text-sm mt-1">
                  Smart 2-column auto-pagination grid for seamless link
                  browsing.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Visual Dashboard Representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          {/* Subtle background glow #241337 */}
          <div className="absolute -inset-4 bg-[#241337] rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-30 transition-opacity" />

          <div className="relative bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] p-4 shadow-2xl overflow-hidden">
            {/* Mockup Browser Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#12121a] rounded-t-[1.5rem] border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/60" />
              </div>
              <div className="mx-auto bg-[#050505] px-4 py-1 rounded-full text-[10px] text-zinc-600 font-mono">
                linksense.ai/yourbrain
              </div>
            </div>

            {/* Mockup Content - Matching image style */}
            <div className="p-6 bg-[#12121a] space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="h-32 w-full bg-gradient-to-r from-purple-500/10 to-emerald-500/10 rounded-2xl border border-white/5 flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 mb-2" />
                <div className="h-2 w-20 bg-zinc-800 rounded-full" />
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                    className={`h-24 rounded-2xl border ${i % 2 === 0 ? "bg-purple-500/5 border-purple-500/10" : "bg-emerald-500/5 border-emerald-500/10"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
