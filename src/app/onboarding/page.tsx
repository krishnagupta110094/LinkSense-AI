"use client";

import { useState } from "react";
// import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Phone, RefreshCcw } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";

export default function OnboardingPage() {
  const { data: session, update } = useSession();
  //   const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    gender: "",
  });

  // Handle changes for both input and select
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const onlyNums = value.replace(/[^0-9]/g, "");
      if (onlyNums.length <= 10) {
        setFormData({ ...formData, [name]: onlyNums });
      }
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.phone || formData.phone.length < 10) {
      toast.error("Please enter a valid phone number!");
      return;
    }
    if (!formData.gender) {
      toast.error("Please select your gender.");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Initializing your digital brain...");

    try {
      // API call to update profile
      await axios.put("/api/dashboard/onboard", formData);

      // Update NextAuth session client-side
      await update({
        ...session,
        user: {
          ...session?.user,
          phone: formData.phone,
          gender: formData.gender,
          isOnboarded: true,
        },
      });

      toast.success("Welcome to the Vault!", { id: toastId });

      // Slight delay for session to sync before redirect
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Update failed. Please try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#050505] text-zinc-200 flex items-center justify-center p-6 font-sans overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[70%] h-[70%] bg-[#241337] rounded-full blur-[140px] opacity-40" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
          Final Touches.
        </h2>
        <p className="text-zinc-500 mb-8 text-sm">
          Initialize your identity in LinkSense AI.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Phone Input */}
          <div className="relative group">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors" />
            <input
              name="phone"
              type="tel"
              value={formData.phone}
              inputMode="numeric"
              placeholder="Phone Number"
              className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-12 outline-none focus:border-[#2dd4bf]/50 text-white font-medium transition-all"
              onChange={handleChange}
            />
          </div>

          {/* Gender Selection */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium bg-[#0c0c0c] appearance-none cursor-pointer"
            >
              <option value="" className="bg-[#0c0c0c] text-zinc-500">
                Select Gender
              </option>
              <option value="male" className="bg-[#0c0c0c] text-white">
                Male
              </option>
              <option value="female" className="bg-[#0c0c0c] text-white">
                Female
              </option>
              <option value="other" className="bg-[#0c0c0c] text-white">
                Other
              </option>
            </select>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all 
              ${loading ? "bg-zinc-800 text-zinc-500" : "bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg"}`}
          >
            {loading ? (
              <>
                <RefreshCcw className="animate-spin w-5 h-5" />
                Processing...
              </>
            ) : (
              "Complete Setup"
            )}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
