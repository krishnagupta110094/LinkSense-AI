"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Send,
  Terminal,
  Database,
  Sparkles,
  AlertCircle,
} from "lucide-react";
// Isme wahi fields hain jo tera API return kar raha hai
interface SaveLinkResponse {
  message: string;
  link: {
    _id: string;
    url: string;
    title: string;
    description?: string;
    image?: string;
    source: string;
    aiSummary: string;
    aiCategory: string;
    aiTags: string[];
    rawContent: string;
    userId: string;
    createdAt: string;
  };
}
export default function DebugPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState<SaveLinkResponse | null>(
    null,
  );

  const testFlow = async () => {
    if (!url) return toast.error("Bhai URL toh daal!");
    setLoading(true);
    setLastResponse(null);

    try {
      const res = await fetch("/api/link/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();

      if (res.ok) {
        setLastResponse(data);
        console.log("Full Response:", data);
        toast.success("AI Analysis Complete!");
      } else {
        toast.error(data.error || "Execution failed!");
      }
    } catch (err) {
      toast.error("Network connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-teal-500/30 selection:text-teal-200 font-sans">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-teal-500/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-teal-500/20 p-2 rounded-lg border border-teal-500/30">
            <Terminal className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              AI Engine Debugger
            </h1>
            <p className="text-zinc-500 text-sm">
              Test your Apify + Gemini + MongoDB pipeline in real-time.
            </p>
          </div>
        </div>

        {/* Input Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl backdrop-blur-xl mb-8 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                type="text"
                placeholder="Paste Twitter/X post URL here..."
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/50 transition-all"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <button
              onClick={testFlow}
              disabled={loading}
              className="bg-teal-500 hover:bg-teal-400 disabled:bg-zinc-800 text-white px-8 py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 group overflow-hidden"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <span>RUN TEST</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {lastResponse && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Meta Info */}
                <div className="bg-zinc-900/30 border border-white/5 p-6 rounded-3xl">
                  <div className="flex items-center gap-2 mb-4 text-zinc-400">
                    <Database className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Metadata Result
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {lastResponse.link.title}
                  </h3>
                  <p className="text-zinc-400 text-sm line-clamp-3">
                    {lastResponse.link.description}
                  </p>
                  <div className="mt-4 p-2 bg-white/5 rounded-lg border border-white/5 inline-block text-[10px] font-mono text-zinc-500">
                    SOURCE: {lastResponse.link.source}
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="bg-teal-500/5 border border-teal-500/20 p-6 rounded-3xl relative overflow-hidden">
                  <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-teal-500/10" />
                  <div className="flex items-center gap-2 mb-4 text-teal-400">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      AI Content Sense
                    </span>
                  </div>
                  <div className="space-y-4 relative z-10">
                    <div>
                      <p className="text-[10px] text-teal-500 font-black uppercase mb-1">
                        AI Summary
                      </p>
                      <p className="text-sm text-zinc-300 italic">
                        {lastResponse.link.aiSummary}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-teal-500 font-black uppercase mb-1">
                        Tags
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {lastResponse.link.aiTags.map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-teal-500/10 border border-teal-500/20 rounded-md text-[10px] text-teal-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Raw JSON Preview */}
              <div className="bg-black border border-white/10 rounded-3xl p-6 font-mono text-xs overflow-x-auto">
                <p className="text-zinc-500 mb-4 font-sans font-bold">
                  Raw DB Document Preview
                </p>
                <pre className="text-teal-500/80">
                  {JSON.stringify(lastResponse.link, null, 2)}
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!lastResponse && !loading && (
          <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
            <AlertCircle className="w-12 h-12 text-zinc-800 mb-4" />
            <p className="text-zinc-600 font-medium text-center px-10">
              Paste a URL and click Run Test to see the magic happen. <br />
              Make sure you are logged in to set the{" "}
              <code className="text-zinc-400">userId</code>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
