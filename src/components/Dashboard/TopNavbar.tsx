"use client";
import React, { useState } from "react";
import { Search, Plus, User, LogOut, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
// Import our new Add Link popup wrapper
import AddLinkModal from "@/components/Dashboard/AddLinkModal";
import { useRouter } from "next/navigation";

const TopNavbar = () => {
  const { data: session } = useSession();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  // --- ADD LINK POPUP STATE ATTACHED ---
  const [isAddLinkOpen, setIsAddLinkOpen] = useState(false);
  const router = useRouter();

  const user = {
    firstName: session?.user?.firstName?.split(" ")[0] || "",
    lastName: session?.user?.lastName?.split(" ")[0] || "",
    email: session?.user?.email || "",
  };

  const getInitials = () => {
    return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <>
      <nav className="h-20 w-full border-b border-white/5 bg-[#050505]/60 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
        {/* 1. Search Bar UI */}
        <div className="relative w-full max-w-md group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-teal-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search your digital brain by tags or keywords..."
            className="w-full bg-zinc-900/30 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-teal-500/40 focus:bg-zinc-900/60 transition-all"
          />
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-6">
          {/* 2. Add Link Button - State click trigger set */}
          <button
            onClick={() => setIsAddLinkOpen(true)}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-black font-black py-2.5 px-5 rounded-xl transition-all active:scale-95 text-xs shadow-lg shadow-teal-500/10 uppercase tracking-wider"
          >
            <Plus className="w-4 h-4 stroke-[3px]" />
            Add New Link
          </button>

          {/* 3. Profile Dropdown Section */}
          <div
            className="relative pt-2 pb-2"
            onMouseEnter={() => setIsProfileOpen(true)}
            onMouseLeave={() => setIsProfileOpen(false)}
          >
            {/* Avatar Trigger */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center cursor-pointer shadow-lg shadow-teal-500/20 border border-white/10"
            >
              <span className="text-[#042f2b] font-black text-sm tracking-tight">
                {getInitials()}
              </span>
            </motion.div>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-64 bg-[#2dd4bf] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                >
                  {/* User Info Header Section */}
                  <div className="px-4 py-3 border-b border-[#042f2b]/10 mb-1">
                    <p className="text-[10px] font-black text-[#042f2b]/50 uppercase tracking-widest leading-none mb-1.5">
                      Logged In As
                    </p>
                    <div className="flex items-center gap-2 text-[#042f2b] font-black text-sm truncate">
                      <User className="w-4 h-4 stroke-[2.5px] shrink-0" />
                      <span className="truncate">
                        {user.firstName} {user.lastName}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#042f2b]/80 text-xs font-bold mt-1 truncate">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </div>
                  </div>

                  {/* Logout Action Button */}
                  <button
                    onClick={() =>
                      signOut({ callbackUrl: "/login?message=signedout" })
                    }
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-700 hover:text-white hover:bg-black/10 transition-all text-sm font-bold text-left group"
                  >
                    <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                    <span>Sign Out</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* --- RENDER ADD LINK WORKSPACE DIALOG MODAL --- */}
      <AnimatePresence>
        {isAddLinkOpen && (
          <AddLinkModal
            isOpen={isAddLinkOpen}
            onClose={() => setIsAddLinkOpen(false)}
            onSuccess={() => {
              // ❌ window.location.reload() ko poora hata do bhai!
              router.refresh(); // Sahi Tarika: Yeh bina page reload kiye database query ko refresh kar dega
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default TopNavbar;
