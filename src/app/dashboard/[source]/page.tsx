"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Globe,
  Calendar,
  ExternalLink,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import LinkDetailModal from "@/components/Dashboard/LinkDetailModal";

// Custom Crisp Brand SVGs for Badges
const TwitterSVG = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const YoutubeSVG = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 58.38 58.38 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 58.38 58.38 0 0 1-15 0 2 2 0 0 1-2-2z" />
    <path d="M10 9l5 3-5 3V9z" />
  </svg>
);

const LinkedinSVG = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramSVG = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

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

interface SourcePageProps {
  params: Promise<{
    source: string;
  }>;
}

export default function SourcePage({ params }: SourcePageProps) {
  const [sourceName, setSourceName] = useState("");
  const [currentSource, setCurrentSource] = useState("");

  const [data, setData] = useState<LinkItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  // --- MODAL STATES ADDED HERE ---
  const [selectedItem, setSelectedItem] = useState<LinkItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);

  // 1. Params unpack logic (Next.js Async Safe)
  useEffect(() => {
    params.then((resolved) => {
      const src = resolved?.source || "";
      setSourceName(src);
      setCurrentSource(src.toUpperCase());
    });
  }, [params]);

  // 2. Fetch logic linked with currentSource dependencies
  const fetchFilteredVaults = async (
    currentPage: number,
    sourceFilter: string,
  ) => {
    if (!sourceFilter) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/link?page=${currentPage}&limit=10&source=${sourceFilter}`,
      );
      if (!res.ok) throw new Error("Fetch failed");
      const result = await res.json();

      setData((prev) =>
        currentPage === 1 ? result.links : [...prev, ...result.links],
      );
      setHasMore(result.hasMore);
    } catch (err) {
      console.error("Error fetching vaults:", err);
      toast.error("Failed to fetch vaults!");
    } finally {
      setLoading(false);
    }
  };

  // Trigger loading process when page updates or filter swings
  useEffect(() => {
    if (currentSource) {
      setTimeout(() => fetchFilteredVaults(page, currentSource), 0);
    }
  }, [page, currentSource]);

  // Infinite Scroll Observer Definition
  const lastElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getSourceDetails = (source: string) => {
    switch (source.toUpperCase()) {
      case "TWITTER":
        return {
          icon: <TwitterSVG />,
          styles: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        };
      case "YOUTUBE":
        return {
          icon: <YoutubeSVG />,
          styles: "bg-red-500/10 text-red-400 border-red-500/20",
        };
      case "LINKEDIN":
        return {
          icon: <LinkedinSVG />,
          styles: "bg-blue-600/10 text-blue-400 border-blue-600/20",
        };
      case "INSTAGRAM":
        return {
          icon: <InstagramSVG />,
          styles: "bg-pink-500/10 text-pink-400 border-pink-500/20",
        };
      default:
        return {
          icon: <Globe className="w-3.5 h-3.5 text-zinc-400" />,
          styles: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight capitalize">
          {sourceName} Vault
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Viewing categorized brain assets filtered by platform source:{" "}
          <span className="text-teal-400 font-bold">{currentSource}</span>
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, index) => {
          const { icon, styles } = getSourceDetails(item.source);
          const formattedDate = new Date(item.createdAt).toLocaleDateString(
            "en-US",
            {
              month: "short",
              day: "numeric",
              year: "numeric",
            },
          );

          const isLastElement = data.length === index + 1;

          return (
            <div
              key={item._id}
              ref={isLastElement ? lastElementRef : null}
              onClick={() => {
                setSelectedItem(item);
                setIsModalOpen(true);
              }}
              className="group relative bg-zinc-900/30 border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-teal-500/30 hover:bg-zinc-900/50 transition-all duration-300 shadow-xl"
            >
              <div>
                {item.image ? (
                  <div className="h-40 w-full overflow-hidden relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="h-28 w-full bg-gradient-to-br from-zinc-900 to-zinc-950 border-b border-white/5 flex items-center justify-center p-4 relative">
                    <span className="text-xs font-mono text-zinc-700 tracking-widest uppercase">
                      {item.source} Asset
                    </span>
                  </div>
                )}

                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex items-center gap-2 px-3 py-1 text-xs font-bold border rounded-full ${styles}`}
                    >
                      {icon}
                      <span className="text-[10px] tracking-wider uppercase">
                        {item.source}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-teal-400/80 bg-teal-500/5 border border-teal-500/10 px-2 py-0.5 rounded-md">
                      {item.aiCategory}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-zinc-100 group-hover:text-teal-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-1 font-medium">
                      {item.description}
                    </p>
                  </div>

                  <div className="bg-black/30 border border-white/5 rounded-xl p-3.5">
                    <p className="text-[10px] font-black text-teal-500 uppercase tracking-wider mb-1">
                      AI Insights Summary
                    </p>
                    <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                      {item.aiSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.aiTags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold text-zinc-500 bg-zinc-900/60 border border-white/5 px-2 py-1 rounded-md hover:text-zinc-300 hover:border-zinc-700 transition-colors cursor-default"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-white/5 mt-4 flex items-center justify-between text-zinc-500">
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formattedDate}</span>
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => handleCopy(item.url, item._id)}
                    className="p-2 hover:bg-white/5 hover:text-zinc-300 rounded-xl transition-colors relative"
                  >
                    {copiedId === item._id ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white/5 hover:text-teal-400 rounded-xl transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Loading State Spinner */}
      {loading && (
        <div className="w-full flex justify-center py-6">
          <Loader2 className="w-6 h-6 text-teal-500 animate-spin" />
        </div>
      )}

      {/* Empty Database Handle fallback */}
      {!loading && data.length === 0 && (
        <div className="text-center py-12 text-zinc-600 font-medium">
          No Data Found related to {sourceName}
        </div>
      )}
      {/* --- RENDER DETAILED MODAL POPUP --- */}
      <AnimatePresence>
        {isModalOpen && (
          <LinkDetailModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedItem(null);
            }}
            item={selectedItem}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
