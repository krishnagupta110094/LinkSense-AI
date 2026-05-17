"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  X, Copy, Check, Calendar, ExternalLink, 
  Tag, Sparkles, Folder, Link2, FileText, Globe, 
  Terminal, ShieldCheck, RefreshCw, Layers 
} from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";

export interface LinkItem {
  _id: string;
  url: string;
  title: string;
  description: string;
  image?: string;
  source: "TWITTER" | "YOUTUBE" | "LINKEDIN" | "INSTAGRAM" | "OTHER";
  aiSummary: string;
  aiCategory: string;
  aiTags: string[];
  rawContent?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

interface LinkDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: LinkItem | null;
}

// Custom Sharp Brand SVGs for Badges
const TwitterSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-blue-400">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const YoutubeSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-red-500">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 58.38 58.38 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 58.38 58.38 0 0 1-15 0 2 2 0 0 1-2-2z" />
    <path d="M10 9l5 3-5 3V9z" />
  </svg>
);

const LinkedinSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-blue-600">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-pink-500">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function LinkDetailModal({ isOpen, onClose, item }: LinkDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !item) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(item.url);
    setCopied(true);
    toast.success("Original URL copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const getSourceIcon = (source: string) => {
    switch (source.toUpperCase()) {
      case "TWITTER": return <TwitterSVG />;
      case "YOUTUBE": return <YoutubeSVG />;
      case "LINKEDIN": return <LinkedinSVG />;
      case "INSTAGRAM": return <InstagramSVG />;
      default: return <Globe className="w-4 h-4 text-zinc-400" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit"
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop Shadow Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
      />

      {/* Modal Container Body with Grid Layout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 h-[85vh]"
      >
        
        {/* ================= LEFT SIDE: FULL HEIGHT IMAGE BANNER (Mobile: Top | Desktop: Left Full) ================= */}
        <div className="relative col-span-1 md:col-span-5 h-56 md:h-full bg-gradient-to-br from-zinc-900 to-zinc-950 border-b md:border-b-0 md:border-r border-white/5 overflow-hidden shrink-0">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover opacity-60 md:opacity-70"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center font-mono text-zinc-800 text-xs tracking-widest uppercase select-none p-4 text-center">
              {item.source} Asset Preview Unavailable
            </div>
          )}
          {/* Subtle Mask Gradient Layer to match fluid split */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0a0a0a] md:from-transparent via-transparent to-[#0a0a0a]/50 md:to-transparent" />
          
          {/* Floating Branding Bottom Left (Desktop Only) */}
          <div className="hidden md:block absolute bottom-6 left-6 z-10">
            <span className="text-[10px] font-mono tracking-widest uppercase bg-black/50 backdrop-blur-md border border-white/5 px-3 py-1.5 rounded-xl text-zinc-500">
              LinkSense Engine v1.0
            </span>
          </div>
        </div>

        {/* ================= RIGHT SIDE: WORKSPACE WINDOW CONTENT (7 Columns) ================= */}
        <div className="col-span-1 md:col-span-7 flex flex-col h-full min-w-0 overflow-hidden">
          
          {/* Header Bar Actions */}
          <div className="p-5 border-b border-white/5 flex items-center justify-between bg-zinc-950/40 shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-zinc-900 border border-white/10 px-2.5 py-1 rounded-xl text-xs font-bold text-zinc-300">
                {getSourceIcon(item.source)}
                <span className="text-[9px] tracking-wider uppercase font-black">{item.source}</span>
              </div>
              <div className="flex items-center gap-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2.5 py-1 rounded-xl text-xs font-black">
                <Folder className="w-3 h-3" />
                <span className="text-[10px] uppercase tracking-tight">{item.aiCategory}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="p-2 bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-400 hover:text-teal-400 rounded-xl transition-all border border-white/5"
                title="Copy Link URL"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                onClick={onClose}
                className="p-2 bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-400 hover:text-red-400 rounded-xl transition-all border border-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Data Engine Area */}
          <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6 custom-scrollbar bg-gradient-to-b from-transparent to-zinc-950/10">
            
            {/* Title & Clickable URL Section */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-zinc-100 tracking-tight leading-snug">
                {item.title}
              </h2>
              <a 
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-teal-400 transition-colors bg-white/5 hover:bg-teal-500/5 px-3 py-2 rounded-xl border border-white/5 group w-full max-w-full"
              >
                <Link2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate flex-1">{item.url}</span>
                <ExternalLink className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <hr className="border-white/5" />

            {/* Description Meta Block */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Original Scraped Context
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed font-medium bg-zinc-900/20 border border-white/5 p-4 rounded-xl">
                {item.description || "No layout description preview extracted during ingestion processing."}
              </p>
            </div>

            {/* AI Insights Analysis Summary */}
            <div className="bg-gradient-to-b from-teal-500/10 to-transparent border border-teal-500/10 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 blur-2xl pointer-events-none" />
              <h3 className="text-xs font-black text-teal-400 flex items-center gap-2 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                AI Summary Engine Log
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-semibold">
                {item.aiSummary}
              </p>
            </div>

            {/* Taxonomy Tag Bundles */}
            <div className="space-y-2.5">
              <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Taxonomies / AI Vectors
              </h4>
              <div className="flex flex-wrap gap-2">
                {item.aiTags.map((tag, idx) => (
                  <span 
                    key={idx}
                    className="text-xs font-bold text-zinc-400 bg-zinc-900/50 border border-white/5 px-2.5 py-1.5 rounded-xl hover:border-zinc-700 hover:text-zinc-200 transition-colors cursor-default"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ================= NEW EXPLICIT FIELDS INTEGRATION (From LinkItem Interface) ================= */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" /> Pipeline Scraping Logs
              </h4>
              
              {/* Raw Content Log Trace Area */}
              {item.rawContent && (
                <div className="bg-black border border-white/5 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-zinc-500 max-h-40 overflow-y-auto custom-scrollbar select-text">
                  <span className="text-zinc-600 block mb-1 border-b border-white/5 pb-1 uppercase text-[9px] font-bold tracking-wider">
                    [rawContent data trace dump]
                  </span>
                  {item.rawContent}
                </div>
              )}

              {/* Advanced Technical Metadata Audit Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[10px] text-zinc-500 bg-zinc-900/10 border border-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2 truncate">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span className="text-zinc-600">USER_ID:</span>
                  <span className="text-zinc-400 truncate" title={item.userId}>{item.userId}</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span className="text-zinc-600">UPDATED_AT:</span>
                  <span className="text-zinc-400">{formatDate(item.updatedAt)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span className="text-zinc-600">SCHEMA_V:</span>
                  <span className="text-zinc-400">{item.__v ?? 0}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Metadata */}
          <div className="p-4 px-6 bg-zinc-950 border-t border-white/5 flex items-center justify-between text-zinc-600 shrink-0 text-[11px] font-medium font-mono">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-600" />
              <span>INDEXED: {formatDate(item.createdAt)}</span>
            </div>
            <span className="text-[9px] tracking-wider text-zinc-700 uppercase">
              DOC_ID: {item._id}
            </span>
          </div>

        </div>

      </motion.div>
    </div>
  );
}