"use client";

import { useState } from "react";
import Link from "next/link";
import { Link as LinkIcon, LogOut, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);

  // Initials nikalne ka logic: First Letter of FirstName + First Letter of LastName
  const getInitials = () => {
    if (!session?.user) return "";
    const f = session.user.firstName?.charAt(0) || "";
    const l = session.user.lastName?.charAt(0) || "";
    return (f + l).toUpperCase() || session.user.email?.charAt(0).toUpperCase();
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 bg-transparent backdrop-blur-xl"
    >
      <div className="max-w-8xl min-w-[350px] mx-auto px-4 md:px-10 py-5 flex justify-between items-center">
        {/* Logo Section - Unchanged */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="bg-white text-black p-1.5 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <LinkIcon className="w-5 h-5 text-gray-600" strokeWidth={3} />
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-xl md:text-2xl lg:text-3xl font-semibold tracking-[0.07em] text-white">
              LinkSense
            </span>
            <span className="text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.07em] text-[#2dd4bf] flex">
              A
              <span className="relative inline-block">
                <motion.span
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-[0.1em] left-[1px] w-[0.2em] h-[0.2em] bg-[#2dd4bf] rounded-full"
                />
                <span className="inline-block">I</span>
              </span>
            </span>
          </div>
        </motion.div>

        {/* Action Buttons / Profile Section */}
        <div className="flex items-center gap-4 md:gap-8">
          {status === "loading" ? (
            <div className="w-10 h-10 rounded-full bg-white/5 animate-pulse p-2" />
          ) : status === "authenticated" ? (
            <div
              className="relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              {/* Profile Logo */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-10 h-10 p-2 rounded-full bg-[#2dd4bf] flex items-center justify-center text-[#042f2b] text-xl font-semibold text-sm cursor-pointer shadow-lg shadow-teal-500/20 border border-white/10"
              >
                {getInitials()}
              </motion.div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-[#2dd4bf] border border-white/5 rounded-2xl p-2 shadow-2xl backdrop-blur-xl"
                  >
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#042f2b] hover:text-white hover:bg-white/5 rounded-xl transition-all"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        // Sign out ke baad login page par redirect hoga with a message query
                        signOut({ callbackUrl: "/login?message=signedout" });
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#042f2b] hover:text-white rounded-xl transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/login"
                  className="text-sm font-bold text-zinc-400 hover:text-white transition-colors"
                >
                  Login
                </Link>
              </motion.div>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <Link
                  href="/signup"
                  className="bg-[#2dd4bf] hover:bg-[#22b09f] text-[#042f2b] px-3 md:px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-lg shadow-teal-500/10 inline-block"
                >
                  Sign Up
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
