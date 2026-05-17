"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  Settings,
  LogOut,
  LinkIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { signOut } from "next-auth/react";

// --- Custom Brand Icons ---
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 58.38 58.38 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 58.38 58.38 0 0 1-15 0 2 2 0 0 1-2-2z" />
    <path d="M10 9l5 3-5 3V9z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- CLEAN ROUTES UPDATED HERE ---
const navItems = [
  {
    name: "All Vaults",
    icon: LayoutDashboard,
    href: "/dashboard", // Default content (Sare links load honge)
    color: "text-teal-500",
  },
  {
    name: "Twitter",
    icon: TwitterIcon,
    href: "/dashboard/twitter",
    color: "text-blue-400",
  },
  {
    name: "YouTube",
    icon: YoutubeIcon,
    href: "/dashboard/youtube",
    color: "text-red-500",
  },
  {
    name: "LinkedIn",
    icon: LinkedinIcon,
    href: "/dashboard/linkedin",
    color: "text-blue-600",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "/dashboard/instagram",
    color: "text-pink-500",
  },
  {
    name: "Others",
    icon: Layers,
    href: "/dashboard/others",
    color: "text-zinc-400",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 border-r border-white/5 bg-[#050505] flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-8 -ml-4">
        {/* Logo Section - Unchanged */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-2 "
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
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] px-4 mb-4">
          Sources
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                    : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? item.color : "group-hover:text-zinc-300"}`}
                />
                <span className="text-sm font-medium">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="active"
                    className="ml-auto w-1 h-4 bg-teal-500 rounded-full"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5 space-y-2">
        <Link href="/dashboard/settings">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Settings</span>
          </div>
        </Link>
        <button
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all text-left"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
