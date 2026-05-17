"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  Phone,
  ShieldCheck,
  Edit3,
  LinkIcon,
  RefreshCcw,
  EyeOff,
  Eye,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [isVerified, setIsVerified] = useState(false); // New State: Track verification
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    phone: "",
    email: "",
    role: "USER",
    otp: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false); // Loading state for APIs
  const [showPassword, setShowPassword] = useState(false); // Toggle for password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Toggle for confirm password
  const router = useRouter();
  // Updated logic: Skip OTP if already verified
  // Step Validation Logic
  const validateStep = () => {
    if (step === 1) {
      if (
        !formData.firstName ||
        !formData.lastName ||
        !formData.gender ||
        !formData.phone ||
        !formData.role ||
        !formData.email
      ) {
        toast.error("Please fill all profile fields to continue.");
        return false;
      }
      // Simple Email regex check
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        toast.error("Please enter a valid email address.");
        return false;
      }
    } else if (step === 2) {
      if (!formData.otp || formData.otp.length < 6) {
        toast.error("Please enter the 6-digit OTP sent to your email.");
        return false;
      }
    } else if (step === 3) {
      if (!formData.password || !formData.confirmPassword) {
        toast.error("Security fields cannot be empty.");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match!");
        return false;
      }
      if (formData.password.length < 6) {
        console.log("plength", formData.password.length);
        toast.error("Password must be at least 6 characters long.");
        return false;
      }
    }
    return true;
  };
  // 1. Send OTP Logic
  const handleSendOTP = async () => {
    // Validation checks
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.gender ||
      !formData.phone ||
      !formData.email
    ) {
      toast.error("All fields are mandatory!");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Sending OTP to your email...");

    try {
      // Axios POST call
      const response = await axios.post("/api/auth/send-otp", {
        email: formData.email,
      });

      // Axios automatic JSON parse kar deta hai, response.data use karo
      toast.success(response.data.message || "OTP sent successfully!", {
        id: toastId,
      });
      setStep(2);
    } catch (error) {
      // Axios errors standard format mein hote hain
      const errorMessage = "Error sending OTP.";
      toast.error(errorMessage, { id: toastId });
      console.error("Axios Send OTP Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify OTP Logic
  const handleVerifyOTP = async () => {
    if (!formData.otp || formData.otp.length < 6) {
      toast.error("6-digit OTP poora daal!");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Verifying OTP...");

    try {
      // Axios POST call
      const response = await axios.post("/api/auth/verify-otp", {
        email: formData.email,
        otp: formData.otp,
      });
      toast.success(response?.data?.message || "OTP Verified!", {
        id: toastId,
      });
      setIsVerified(true);
      setStep(3);
    } catch (error) {
      const errorMessage = "Invalid OTP.";
      toast.error(errorMessage, { id: toastId });
      console.error("Axios Verify OTP Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 3. Final Registration
  const handleRegister = async () => {
    if (!validateStep()) return;
    setLoading(true);
    const toastId = toast.loading("Initializing your digital brain...");
    try {
      const response = await axios.post("/api/auth/register", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        role: formData.role || "USER",
        password: formData.password,
      });
      toast.success(response.data.message || "Welcome to LinkSense AI!", {
        id: toastId,
      });
      // Redirect to login page after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (error) {
      const msg = "Registration failed.";
      console.error("Registration Failed: ", error);
      toast.error(msg, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (!validateStep()) return;
    if (step === 1 && !isVerified) {
      handleSendOTP();
    } else if (step === 1 && isVerified) {
      setStep(3);
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step === 3 && isVerified) {
      setStep(1);
    } else {
      setStep(step - 1);
    }
  };

  // Logic to allow email change if they really want to, which resets verification
  const resetEmailVerification = () => {
    setIsVerified(false);
    setFormData({ ...formData, otp: "" });
  };

  // Direct jump to first step for editing
  const goToEdit = () => setStep(1);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    // Phone number validation logic
    if (name === "phone") {
      // Sirf numbers allow karo aur max 10 digits
      const onlyNums = value.replace(/[^0-9]/g, "");
      if (onlyNums.length <= 10) {
        setFormData({ ...formData, [name]: onlyNums });
      }
      return; // Function yahi se return ho jayega phone ke liye
    }

    // Baaki sabhi fields ke liye normal logic
    setFormData({ ...formData, [name]: value });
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
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[70%] h-[70%] bg-[#241337] rounded-full blur-[140px] opacity-40" />
      </div>

      {/* Brand Header */}

      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        onClick={() => router.push("/")}
        className="flex items-center gap-2 cursor-pointer mb-4 z-10"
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

      <div className="relative z-10 w-full max-w-lg bg-[#0c0c0c] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
        {/* Progress Dots */}
        <div className="flex justify-center gap-3 mb-10">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${step >= i ? "w-8 bg-[#2dd4bf]" : "w-4 bg-zinc-800"}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1: Personal Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Basic Profile Info...
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={formData.firstName}
                  placeholder="First Name"
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium"
                  onChange={handleChange}
                />
                <input
                  name="lastName"
                  value={formData.lastName}
                  placeholder="Last Name"
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium"
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  {/* Gender Icon (User) */}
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
                    /* pl-12 add kiya icon ke liye space banane ko */
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium bg-[#0c0c0c] appearance-none cursor-pointer"
                    onChange={handleChange}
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
                  {/* Custom Arrow Icon (Optional but looks premium) */}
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
                <div className="relative group">
                  {/* Role Icon (User) */}
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 32 32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors"
                      style={{ transform: "rotate(-45deg)" }}
                    >
                      <g>
                        <path d="M26.4,21.1c-0.9-0.4-1.5-1.3-1.5-2.3l0-4.9c0-2.4-0.9-4.6-2.7-6.2C20.5,5.9,18.1,5,15.6,5c-4.9,0.1-8.9,4.3-8.9,9.2 c0,4-1,8.1-2.9,11.7l-0.5,1" />
                        <path d="M15.9,1c-7.2,0-13,6.1-13,13.6c0,0.6,0.4,1,1,1" />
                        <path d="M19.3,10.3C18.3,9.4,17,8.9,15.6,9c-2.5,0.1-4.4,2.1-4.4,4.5c0,5.5-1.6,10.9-4.6,15.7l-0.1,0.2" />
                        <path d="M17,14.1c0.1-0.5-0.3-1-0.9-1.1c-0.5-0.1-1,0.3-1.1,0.9l-0.2,1.4" />
                      </g>
                    </svg>
                  </div>
                  <select
                    name="role"
                    value={formData.role}
                    /* pl-12 add kiya icon ke liye space banane ko */
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium bg-[#0c0c0c] appearance-none cursor-pointer"
                    onChange={handleChange}
                  >
                    <option value="" className="bg-[#0c0c0c] text-zinc-500">
                      Select role
                    </option>
                    <option value="USER" className="bg-[#0c0c0c] text-white">
                      User
                    </option>
                    {/* <option value="PRO" className="bg-[#0c0c0c] text-white">
                      Pro User
                    </option> */}
                    {/* <option value="ADMIN" className="bg-[#0c0c0c] text-white">
                      Admin
                    </option> */}
                  </select>
                  {/* Custom Arrow Icon (Optional but looks premium) */}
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
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-4 w-5 h-5 text-zinc-600" />
                <input
                  name="phone"
                  value={formData.phone}
                  placeholder="Phone Number"
                  type="tel"
                  inputMode="numeric"
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium pl-12"
                  onChange={handleChange}
                />
              </div>
              <div className="relative group">
                <Mail
                  className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${isVerified ? "text-[#2dd4bf]" : "text-zinc-600"}`}
                />

                <input
                  name="email"
                  value={formData.email}
                  type="email"
                  readOnly={isVerified}
                  placeholder="Email Address"
                  /* pr-20 add kiya hai taaki button ke liye space rahe */
                  className={`w-full h-14 bg-white/5 border rounded-xl pl-12 pr-20 outline-none transition-all text-white font-medium text-sm md:text-base ${
                    isVerified
                      ? "border-[#2dd4bf]/40 opacity-80 cursor-not-allowed"
                      : "border-white/10 focus:border-[#2dd4bf]/50 focus:bg-white/[0.08]"
                  }`}
                  onChange={handleChange}
                />

                {isVerified && (
                  <button
                    type="button"
                    onClick={resetEmailVerification}
                    /* Centering fix and whitespace-nowrap to prevent collapse */
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#2dd4bf] font-black flex items-center gap-1.5 hover:bg-[#2dd4bf]/10 px-2 py-1.5 rounded-lg transition-all whitespace-nowrap"
                  >
                    <RefreshCcw className="w-3 h-3 shrink-0" />
                    <span className="hidden md:block">CHANGE</span>
                  </button>
                )}
              </div>
              <button
                onClick={nextStep}
                disabled={loading} // Loading true hote hi button disable ho jayega
                className={`w-full h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all 
    ${
      loading
        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" // Disabled state styling
        : "bg-white text-black hover:scale-[1.02] active:scale-95" // Active state styling
    }`}
              >
                {loading ? (
                  <>
                    <RefreshCcw className="w-5 h-5 animate-spin" />{" "}
                    {/* Spinner dikhane ke liye */}
                    Processing...
                  </>
                ) : (
                  <>
                    {isVerified ? "Continue to Security" : "Next Step"}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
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
          )}

          {/* STEP 2: Email Verification (OTP) */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 text-center"
            >
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-emerald-500" />
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Verify Email.
              </h2>
              <p className="text-zinc-500 text-sm">
                OTP sent to <span className="text-white">{formData.email}</span>
              </p>
              <input
                name="otp"
                value={formData.otp}
                maxLength={6}
                placeholder="Enter OTP"
                className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-6 outline-none transition-all focus:border-[#2dd4bf]/50 focus:bg-white/[0.08] text-white font-medium text-center text-2xl tracking-[0.5em] font-black"
                onChange={handleChange}
              />
              <div className="flex gap-4 pt-4">
                <button
                  onClick={prevStep}
                  className="px-6 h-14 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleVerifyOTP}
                  disabled={loading} // API hit hote hi disable ho jayega
                  className={`w-full h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all 
    ${
      loading
        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
        : "bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/5"
    }`}
                >
                  {loading ? (
                    <>
                      <RefreshCcw className="w-5 h-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Security with Toggle Eye */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Security.
              </h2>

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors" />
                <input
                  name="password"
                  value={formData.password}
                  type={showPassword ? "text" : "password"}
                  placeholder="Create Password"
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-12 outline-none transition-all focus:border-[#2dd4bf]/50 text-white font-medium"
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

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#2dd4bf] transition-colors" />
                <input
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-12 outline-none transition-all focus:border-[#2dd4bf]/50 text-white font-medium"
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={prevStep}
                  className="px-6 h-14 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextStep}
                  className="w-full h-14 bg-white text-black rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition-all"
                >
                  Final Review <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Review & Register */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  Review.
                </h2>
                <button
                  onClick={goToEdit}
                  className="flex items-center gap-2 text-xs font-bold text-[#2dd4bf] hover:bg-[#2dd4bf]/10 px-3 py-1.5 rounded-lg transition-all"
                >
                  <Edit3 className="w-4 h-4" /> EDIT
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 text-sm bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Full Name</span>
                  <span className="text-white font-bold">
                    {formData.firstName} {formData.lastName}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Contact</span>
                  <span className="text-white font-bold">{formData.phone}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Email</span>
                  <span className="text-white font-bold">
                    {formData.email} {isVerified && "✅"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Account Type</span>
                  <span className="text-[#2dd4bf] font-bold">
                    {formData.role}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Gender</span>
                  <span className="text-white font-bold capitalize">
                    {formData.gender || "Not specified"}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={prevStep}
                  className="px-6 h-14 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleRegister}
                  disabled={loading} // Loading ke waqt button disable ho jayega
                  className={`w-full h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg 
    ${
      loading
        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed shadow-none"
        : "bg-emerald-500 text-black hover:scale-[1.02] active:scale-95 shadow-emerald-500/20"
    }`}
                >
                  {loading ? (
                    <>
                      <RefreshCcw className="w-5 h-5 animate-spin" />
                      Initializing...
                    </>
                  ) : (
                    <>Register Now</>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-8 text-zinc-600 text-sm">
        Already have a brain vault?{" "}
        <Link
          href="/login"
          className="text-[#2dd4bf] hover:underline font-bold"
        >
          Login
        </Link>
      </p>
    </main>
  );
}
