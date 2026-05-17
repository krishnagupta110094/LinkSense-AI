"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight, Eye, EyeOff, RefreshCcw } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const message = searchParams.get("message");

  useEffect(() => {
    if (message === "signedout") {
      // Refresh ke baad bhi ye logic check karega aur toast dikha dega
      toast.success("Signed out successfully. See you soon!");

      // Optional: URL se query clean karne ke liye (taaki baar baar refresh pe toast na aaye)
      const url = new URL(window.location.href);
      url.searchParams.delete("message");
      window.history.replaceState({}, "", url.toString());
    }
  }, [message]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Basic Validation
    if (!formData.email || !formData.password) {
      toast.error("Please fill all the fields.");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Verifying your vault access...");

    try {
      // 2. NextAuth SignIn Call
      const res = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false, // Page reload hone se rokta hai
      });

      console.log("Login response:", res);

      if (!res) {
        toast.error("Error while logging in.", { id: toastId });
        return;
      }

      // 3. Error Handling
      if (res.error) {
        // NextAuth default errors ya custom errors ko handle karein
        if (res.error === "CredentialsSignin") {
          toast.error("Invalid email or password. Please try again!", {
            id: toastId,
          });
        } else {
          toast.error(res.error || "Login failed.", { id: toastId });
        }
      }

      // 4. Success Logic
      if (res.ok) {
        toast.success("Welcome back to LinkSense AI! 🧠", { id: toastId });

        // Chhota sa delay redirection ke liye (Smooth UX)
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
      }
    } catch (error) {
      console.error("Login Submission Error:", error);
      toast.error("Kuch technical error hua hai bhai.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#050505] text-zinc-200 flex flex-col items-center justify-center p-6 font-sans overflow-hidden">
      {/* Background Glow - LinkSense Theme */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[70%] h-[70%] bg-[#241337] rounded-full blur-[140px] opacity-40" />
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 w-full max-w-md bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
      >
        <div className="mb-10">
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl font-bold text-white tracking-tight mb-2"
          >
            Welcome back to
          </motion.h2>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onClick={() => router.push("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            {/* <div className="bg-white text-black p-1.5 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <LinkIcon className="w-5 h-5 text-gray-600" strokeWidth={3} />
            </div> */}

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
          <p className="text-zinc-500 mt-2 text-sm">
            Enter your credentials to access your brain vault.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors" />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-12 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium"
              onChange={handleChange}
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors" />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-12 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium"
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-xs font-bold text-[#2dd4bf] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading} // Loading true hone par button physically lock ho jayega
            className={`w-full h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg 
    ${
      loading
        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed shadow-none"
        : "bg-white text-black hover:scale-[1.02] active:scale-95"
    }`}
          >
            {loading ? (
              <>
                <RefreshCcw className="w-5 h-5 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                Access Vault <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-500"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0c0c0c] px-4 text-zinc-500 font-bold tracking-widest">
              or continue with
            </span>
          </div>
        </div>

        {/* Social Login (Optional but looks cool) */}
        <button
          onClick={handleGoogleLogin}
          className="w-full h-14 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="30"
            height="30"
            viewBox="0 0 48 48"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            ></path>
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            ></path>
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
          </svg>
          Continue with Google
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-zinc-600 text-sm"
      >
        New to the repository?{" "}
        <Link
          href="/signup"
          className="text-[#2dd4bf] hover:underline font-bold"
        >
          Create an Account
        </Link>
      </motion.p>
    </main>
  );
}
