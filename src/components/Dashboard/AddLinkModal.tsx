"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, Link2, Loader2, Sparkles } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation"; // Router handler add kiya

interface AddLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void; // Agar data add hone ke baad grid refresh karni ho
}

export default function AddLinkModal({
  isOpen,
  onClose,
  onSuccess,
}: AddLinkModalProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // Router initialization

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      toast.error("Bhai, pehle URL toh paste kar le!");
      return;
    }

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      toast.error("Valid URL daal bhai (https://...)");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Link scraping in Process...");

    try {
      const response = await axios.post("/api/link/save", { url });
      console.log("Backend Se Response Aaya:", response.data);

      if (response.status === 200 || response.status === 201) {
        toast.success("Link saved successfully with AI insights! 🧠", {
          id: toastId,
        });

        setUrl(""); // Input reset

        const detectedSource =
          response.data?.source || response.data?.link?.source;
        const targetRoute = detectedSource
          ? `/dashboard/${detectedSource.toLowerCase()}`
          : "/dashboard";

        // Pehle popup ko close karo aur router refresh trigger karo
        onClose();
        if (onSuccess) onSuccess(); // Yeh ab router.refresh() chalayega bina crash kiye

        // Ab bina hard reload ke clean navigation execute hoga
        router.push(targetRoute);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const backendError = error.response?.data?.error || error.message;
        toast.error(backendError, { id: toastId });
      } else if (error instanceof Error) {
        toast.error(error.message, { id: toastId });
      } else {
        toast.error("Error in Scraping Pipeline", {
          id: toastId,
        });
      }
      console.error("LinkSense Ingestion Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Background Dim Backdrop - Locked during active ingestion */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={!loading ? onClose : undefined} // Loading state par click handler dissolve
        className={`absolute inset-0 bg-black/80 backdrop-blur-sm ${
          loading ? "cursor-not-allowed pointer-events-none" : "cursor-pointer"
        }`}
      />

      {/* Actual Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden"
      >
        {/* Subtle Decorative Glow over header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-teal-500/10 blur-3xl pointer-events-none" />

        {/* Modal Title Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-teal-500/10 border border-teal-500/20 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-teal-400" />
            </div>
            <h3 className="text-base font-black text-white tracking-tight">
              Ingest New Link Asset
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={loading} // API progression block tracking exit disabled
            className="p-1.5 hover:bg-white/5 text-zinc-500 hover:text-zinc-200 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* URL Submission Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">
              Source URL Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                <Link2 className="h-4 w-4 text-zinc-600 group-focus-within:text-teal-500 transition-colors" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste Twitter, YouTube, or Instagram link..."
                disabled={loading} // Disable modifications mid-stream
                className="w-full bg-zinc-900/40 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-teal-500/40 focus:bg-zinc-900/60 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          {/* Dialog Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading} // Cancel lockout
              className="px-4 py-2 text-xs font-bold text-zinc-400 hover:text-zinc-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-black font-black py-2.5 px-4 rounded-xl transition-all active:scale-95 text-xs uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-teal-500/10"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Save To Vault"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
