"use client";

import Link from "next/link";
import { Link as LinkIcon, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion"; // Framer Motion added

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-20 pb-10 overflow-hidden font-sans">
      {/* Background Glow Effect - #241337 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-[#241337] rounded-full blur-[150px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-1"
          >
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="bg-white text-black p-1.5 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <LinkIcon className="w-5 h-5 text-gray-600" strokeWidth={3} />
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-xl md:text-2xl lg:text-3xl font-semibold tracking-[0.07em] text-white">
                  LinkSense
                </span>

                {/* AI Text Section */}
                <span className="text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.07em] text-[#2dd4bf] flex">
                  A
                  <span className="relative inline-block">
                    {/* Dot Animation */}
                    <motion.span
                      animate={{
                        y: [0, -6, 0], // Up and Down movement
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -top-[0.1em] left-[1px] w-[0.2em] h-[0.2em] bg-[#2dd4bf] rounded-full"
                    />
                    {/* Stem of 'i' */}
                    <span className="inline-block">I</span>
                  </span>
                </span>
              </div>
            </motion.div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Building the ultimate AI-powered repository for your digital life.
              Organize, search, and curate your knowledge base instantly.
            </p>
            <div className="flex gap-4">
              {/* Github SVG */}
              <Link
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <motion.div whileHover={{ y: -3, scale: 1.1 }}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </motion.div>
              </Link>
              {/* X SVG */}
              <Link
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <motion.div whileHover={{ y: -3, scale: 1.1 }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </motion.div>
              </Link>
              {/* Insta SVG */}
              <Link
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <motion.div whileHover={{ y: -3, scale: 1.1 }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </motion.div>
              </Link>
              {/* LinkedIn SVG */}
              <Link
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <motion.div whileHover={{ y: -3, scale: 1.1 }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </motion.div>
              </Link>
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <h4 className="text-white font-bold mb-6 tracking-tight">
              Product
            </h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  AI Search
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Brain Vault
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Smart Pagination
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  API Access
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            <h4 className="text-white font-bold mb-6 tracking-tight">
              Resources
            </h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  PKM Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Digital Curation
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Call to Action Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-[#241337]/20 border border-white/5 p-6 rounded-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="w-5 h-5 text-emerald-500" />
              <span className="text-white font-bold text-sm">
                Join the Beta
              </span>
            </div>
            <p className="text-zinc-500 text-xs mb-4 leading-relaxed">
              Experience the debounced search and AI indexing before anyone
              else.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white text-black py-2.5 rounded-lg text-sm font-bold hover:bg-zinc-200 transition-all"
            >
              Sign Up Free
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-zinc-600 text-xs font-medium">
            © 2026 LinkSense Project. Built for the future of Digital Brains.
          </p>
          <div className="flex gap-6 text-xs text-zinc-600 font-medium">
            <Link href="#" className="hover:text-zinc-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
