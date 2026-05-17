"use client";

import { Brain, Search, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-12 flex flex-col items-center overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#050505]" />

        {/* Animated Background Glow */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-[#241337] rounded-full blur-[140px]"
        />

        <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] bg-[#241337] rounded-full blur-[120px] opacity-20" />

        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="max-w-7xl min-w-[350px] mx-auto text-center relative z-10 px-4">
        {/* Heading Section */}
        <div className="mb-20">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1]"
          >
            Your Digital Brain, <br />
            <span className="text-zinc-500">making sense of every link.</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed"
          >
            LinkSense is your AI-powered repository. Save, filter, and instantly
            search through your curated content from Instagram, YouTube, and
            Twitter.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Brain Vault */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
            className="group relative flex flex-col"
          >
            <div className="relative h-[280px] rounded-[2rem] border border-white/5 p-1 transition-all duration-500 group-hover:border-white/10 group-hover:bg-zinc-900/40">
              <div className="h-full w-full rounded-[1.8rem] bg-[#2A2730] border border-white/5 flex flex-col p-6 shadow-2xl overflow-hidden">
                <div className="flex gap-1.5 mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex flex-col gap-3 opacity-60 group-hover:opacity-80 transition-opacity">
                  <div className="h-24 w-full bg-[#3F3C44] rounded-xl flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/5" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-10 bg-[#3F3C44] rounded-lg" />
                    <div className="h-10 bg-[#3F3C44] rounded-lg" />
                  </div>
                  <div className="h-6 w-full bg-[#3F3C44] rounded-full mt-2" />
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-zinc-500" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
                  Structure
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">Brain Vault</h3>
              <p className="text-zinc-500 text-sm mt-2 text-center">
                A deep-structured repository for your digital links.
              </p>
            </div>
          </motion.div>

          {/* Card 2: AI Intelligence */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
            className="group relative flex flex-col"
          >
            <div className="relative h-[280px] rounded-[2rem] border border-white/5 p-1 transition-all duration-500 group-hover:border-white/10 group-hover:bg-zinc-900/40">
              <div className="h-full w-full rounded-[1.8rem] bg-[#2A2730] border border-white/5 flex flex-col items-center justify-center p-6 shadow-2xl relative overflow-hidden">
                <div className="w-full space-y-4 relative z-10">
                  <div className="w-full h-12 bg-[#3F3C44] rounded-full flex items-center px-4">
                    <Search className="w-4 h-4 text-white/20 mr-3" />
                    <motion.div
                      animate={{ width: ["20%", "60%", "20%"] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                      className="h-1.5 bg-white/10 rounded-full"
                    />
                  </div>
                  <div className="h-10 w-full bg-[#3F3C44]/50 border border-white/5 rounded-xl" />
                  <div className="h-10 w-full bg-[#3F3C44]/50 border border-white/5 rounded-xl" />
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-zinc-500" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
                  Search
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Smart Filter Search
              </h3>
              <p className="text-zinc-500 text-sm mt-2 text-center">
                Lightning fast debounced search for LinkSense.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Automate */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
            className="group relative flex flex-col"
          >
            <div className="relative h-[280px] rounded-[2rem] border border-white/5 p-1 transition-all duration-500 group-hover:border-white/10 group-hover:bg-zinc-900/40">
              <div className="h-full w-full rounded-[1.8rem] bg-[#2A2730] border border-white/5 flex items-center justify-center p-6 shadow-2xl overflow-hidden">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#3F3C44] rounded-2xl flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white/10 rounded-full" />
                  </div>
                  <ArrowRight className="text-white/10 group-hover:text-emerald-500 transition-colors" />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 bg-[#3F3C44] border border-emerald-500/30 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                  >
                    <div className="w-6 h-6 border-2 border-emerald-500 rounded-md" />
                  </motion.div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 border-2 border-zinc-500 rounded-sm" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
                  Flow
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">Content Flows</h3>
              <p className="text-zinc-500 text-sm mt-2 text-center">
                Auto-categorize every link you add to LinkSense.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
