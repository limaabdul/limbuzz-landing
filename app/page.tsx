"use client";

import React, { useState } from "react";
import {
  Download,
  Play,
  WifiOff,
  Mic,
  PhoneCall,
  MapPin,
  Hand,
  Users,
  Globe,
  MessageSquare,
  History,
  Handshake,
  Plus,
  Minus,
  ArrowRight,
  X,
  Menu,
  Smartphone,
  Clock,
  Home,
  AlertCircle,
  User,
  Shield,
  SignalHigh,
  Lock,
} from "lucide-react";

const HEADER_LOGO_SRC = "/limbuzz%20logo%20(2).png";
const TRANSPARENT_LOGO_SRC = "/limbuzz-logo-transparent.png";

const ANDROID_APP_URL =
  "https://drive.google.com/file/d/1qSYiAQok9-bMrrCM9obPlCzLhz1lOvHS/view?usp=drivesdk";

const DEMO_VIDEO_EMBED_URL =
  "https://drive.google.com/file/d/1KUjKc3gNpPkPVSQPM3_QDibEHFDWp9vG/preview";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "X":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/limbuzz_sos?bqrl=eTJxeXgyNm5ndGxo&utm_source=qr",
  },
  {
    name: "X",
    href: "https://x.com/limbuzz_sos?s=11",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@limbuzz_sos",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
  },
];

export default function LimbuzzLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [phoneScreenMode, setPhoneScreenMode] = useState<"login" | "sos">(
    "login"
  );
  const [loginMessage, setLoginMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Does LIMBUZZ work without internet?",
      answer:
        "Yes. LIMBUZZ is built offline-first. When you trigger SOS, it automatically sends emergency SMS alerts with your GPS coordinates and initiates emergency calls over your regular mobile network—even with zero mobile data or Wi-Fi.",
    },
    {
      question: "Do my emergency contacts need the app?",
      answer:
        "No. Your trusted contacts receive instant SMS messages containing your live location link and receive direct phone calls on any mobile phone, whether they have LIMBUZZ installed or not.",
    },
    {
      question: "Is LIMBUZZ available on iPhone and Android?",
      answer:
        "LIMBUZZ is currently available for Android devices. Our iOS version for iPhone is in final preparation and will launch very soon.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handlePhoneLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginMessage("Welcome back! Emergency services ready.");
    setTimeout(() => {
      setLoginMessage("");
      setPhoneScreenMode("sos");
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#00183D] overflow-x-hidden">
      {/* ==================== 1. TOP NAVIGATION BAR (uses limbuzz logo (2).png) ==================== */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#00183D]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Header Logo */}
          <a href="#" className="flex items-center group shrink-0">
            <img
              src={HEADER_LOGO_SRC}
              alt="LIMBUZZ — Every Second Matters"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#00183D]/80">
            <a href="#" className="text-[#1565CD] font-semibold">
              Home
            </a>
            <a href="#how-it-works" className="hover:text-[#1565CD] transition">
              How it Works
            </a>
            <a href="#fingertips" className="hover:text-[#1565CD] transition">
              Features
            </a>
            <a href="#about" className="hover:text-[#1565CD] transition">
              About
            </a>
            <a href="#partnerships" className="hover:text-[#1565CD] transition">
              Partnerships
            </a>
            <a href="#faq" className="hover:text-[#1565CD] transition">
              FAQ
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPhoneScreenMode("login")}
              className="px-5 py-2.5 rounded-full border border-[#00183D]/20 text-sm font-semibold text-[#00183D] hover:border-[#00183D] transition cursor-pointer"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#00183D] text-white text-sm font-semibold flex items-center gap-2 hover:bg-[#1565CD] transition cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download App
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#00183D] hover:bg-[#00183D]/5"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#00183D]/10 px-6 py-5 space-y-4">
            <div className="flex flex-col space-y-3 text-sm font-semibold">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-[#1565CD]">
                Home
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                How it Works
              </a>
              <a href="#fingertips" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <a href="#partnerships" onClick={() => setMobileMenuOpen(false)}>
                Partnerships
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
            </div>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPhoneScreenMode("login");
                }}
                className="w-full py-2.5 rounded-full border border-[#00183D]/20 text-center text-sm font-semibold"
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDownloadModalOpen(true);
                }}
                className="w-full py-2.5 rounded-full bg-[#00183D] text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download App
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================== 2. HERO SECTION ==================== */}
      <section className="pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D0F0E2] text-[#00183D] text-xs sm:text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#1565CD]" />
                Personal Safety for Everyone
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.08] tracking-tight text-[#00183D]">
                A faster way to reach out for{" "}
                <span className="italic text-[#1565CD] relative inline-block">
                  help.
                  <svg
                    className="w-full h-3 -mt-1 text-[#7CD4AE]"
                    viewBox="0 0 120 12"
                    fill="none"
                  >
                    <path
                      d="M2 9C32 3 88 3 118 9"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#00183D]/75 max-w-xl leading-relaxed">
                Alert your emergency contacts, share your location and make
                emergency calls, even without mobile data.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setDownloadModalOpen(true)}
                  className="px-7 py-3.5 rounded-full bg-[#00183D] text-white font-semibold text-sm sm:text-base flex items-center gap-2.5 hover:bg-[#1565CD] transition shadow-md cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download App
                </button>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full bg-white border border-[#00183D]/15 text-[#00183D] font-semibold text-sm sm:text-base flex items-center gap-2.5 hover:border-[#1565CD] hover:text-[#1565CD] transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Demo
                </button>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <div className="flex -space-x-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#1565CD] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#FAF8F3]">
                    AO
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#00183D] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#FAF8F3]">
                    CI
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#2686F6] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#FAF8F3]">
                    ZM
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#D0F0E2] text-[#00183D] text-xs font-bold flex items-center justify-center ring-2 ring-[#FAF8F3]">
                    +2k
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#00183D]/75 leading-snug">
                  Join a growing community
                  <br />
                  for safer communities.
                </p>
              </div>
            </div>

            {/* Right Column: Smartphone Mockup (uses limbuzz-logo-transparent.png) */}
            <div className="lg:col-span-6 relative flex flex-col items-center">
              <div className="absolute -z-10 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-[#D0F0E2]/70 blur-2xl top-6" />

              <div className="relative w-[275px] sm:w-[300px] bg-[#0F172A] rounded-[44px] p-3 shadow-2xl border-4 border-[#1E293B] transform rotate-2 hover:rotate-0 transition duration-500">
                <div className="w-24 h-5 bg-[#0F172A] rounded-b-2xl mx-auto absolute top-3 left-1/2 -translate-x-1/2 z-20" />

                {phoneScreenMode === "login" ? (
                  <div className="bg-gradient-to-b from-[#F0F7FF] to-white rounded-[34px] pt-9 pb-4 px-5 flex flex-col justify-between h-[520px] relative overflow-hidden">
                    <div className="text-center space-y-1.5">
                      <div className="flex justify-center">
                        <img
                          src={TRANSPARENT_LOGO_SRC}
                          alt="LIMBUZZ"
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                      <h2 className="font-serif text-lg font-bold text-[#00183D] pt-1">
                        Log In to LIMBUZZ
                      </h2>
                      <p className="text-[11px] text-[#00183D]/65">
                        Sign in to manage your emergency circle
                      </p>
                    </div>

                    <form onSubmit={handlePhoneLogin} className="space-y-2.5 my-auto">
                      <div>
                        <label className="block text-[10px] font-bold text-[#00183D] mb-1">
                          Email or Phone Number
                        </label>
                        <input
                          type="text"
                          placeholder="you@example.com"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#00183D]/15 text-xs text-[#00183D] focus:outline-none focus:border-[#1565CD]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#00183D] mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#00183D]/15 text-xs text-[#00183D] focus:outline-none focus:border-[#1565CD]"
                          />
                          <Lock className="w-3.5 h-3.5 text-[#00183D]/40 absolute right-3 top-2.5" />
                        </div>
                      </div>

                      {loginMessage && (
                        <p className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg text-center">
                          {loginMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-[#00183D] text-white text-xs font-bold hover:bg-[#1565CD] transition cursor-pointer mt-1"
                      >
                        Log In
                      </button>
                    </form>

                    <div className="border-t border-gray-100 pt-2.5 flex items-center justify-between text-[10px] font-semibold">
                      <span className="text-[#00183D]/60">Need SOS now?</span>
                      <button
                        type="button"
                        onClick={() => setPhoneScreenMode("sos")}
                        className="text-[#1565CD] font-bold underline cursor-pointer"
                      >
                        Switch to SOS →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-[34px] pt-8 pb-4 px-5 flex flex-col justify-between h-[520px] relative overflow-hidden">
                    <div className="flex justify-between items-center text-[11px] font-bold text-[#00183D]/70 px-1">
                      <span>9:41</span>
                      <button
                        type="button"
                        onClick={() => setPhoneScreenMode("login")}
                        className="text-[10px] underline text-[#1565CD] cursor-pointer"
                      >
                        Log In Screen
                      </button>
                    </div>

                    <div className="text-center mt-2 space-y-2">
                      <div className="flex justify-center">
                        <img
                          src={TRANSPARENT_LOGO_SRC}
                          alt="LIMBUZZ"
                          className="h-7 w-auto object-contain"
                        />
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#D0F0E2] text-[#00183D] text-[11px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                          Ready
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#00183D] pt-1">
                        Emergency SOS
                      </p>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center">
                      <div className="w-44 h-44 rounded-full bg-red-500/15 flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => setDemoModalOpen(true)}
                          className="w-36 h-36 rounded-full bg-gradient-to-b from-[#FF4B4B] to-[#DC2626] text-white shadow-xl shadow-red-500/30 flex flex-col items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
                        >
                          <span className="text-3xl font-black leading-none">*</span>
                          <span className="text-2xl font-extrabold tracking-wider mt-1">
                            SOS
                          </span>
                        </button>
                      </div>
                      <p className="text-[11px] text-[#00183D]/60 mt-3 font-medium">
                        Hold 3 seconds to alert contacts
                      </p>
                    </div>

                    <div className="border-t border-gray-100 pt-2.5 flex justify-around items-center text-[10px] font-semibold text-gray-400">
                      <div className="flex flex-col items-center text-[#1565CD]">
                        <Home className="w-4 h-4 mb-0.5" />
                        Home
                      </div>
                      <div className="flex flex-col items-center">
                        <AlertCircle className="w-4 h-4 mb-0.5" />
                        SOS
                      </div>
                      <div className="flex flex-col items-center">
                        <Clock className="w-4 h-4 mb-0.5" />
                        History
                      </div>
                      <div className="flex flex-col items-center">
                        <User className="w-4 h-4 mb-0.5" />
                        Profile
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. 4-COLUMN FEATURE STRIP ==================== */}
      <section className="py-10 bg-white border-y border-[#00183D]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: WifiOff,
                title: "Works Offline",
                desc: "Send alerts and SMS even without internet.",
              },
              {
                icon: Mic,
                title: "Voice Recording",
                desc: "Record audio during an emergency.",
              },
              {
                icon: PhoneCall,
                title: "Automatic Calls",
                desc: "Call your emergency contacts instantly.",
              },
              {
                icon: MapPin,
                title: "Location Sharing",
                desc: "Share your real-time location with trusted contacts.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D0F0E2] text-[#00183D] flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#00183D]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#00183D]/70 mt-1 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. HOW IT WORKS (3 STEPS) ==================== */}
      <section id="how-it-works" className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#1565CD] mb-2">
                HOW IT WORKS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00183D]">
                Get help in{" "}
                <span className="italic text-[#1565CD]">three simple</span> steps.
              </h2>
            </div>

            <svg
              className="hidden md:block w-36 h-14 text-[#7CD4AE]"
              viewBox="0 0 150 60"
              fill="none"
            >
              <path
                d="M5 45C35 45 55 10 42 10C29 10 45 48 85 45C115 42 130 25 145 20"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {[
              {
                num: "01",
                icon: Hand,
                title: "Trigger SOS",
                desc: "Hold for 3 seconds.",
              },
              {
                num: "02",
                icon: MapPin,
                title: "Share your location",
                desc: "With trusted contacts.",
              },
              {
                num: "03",
                icon: Users,
                title: "Get help faster",
                desc: "From your contacts and nearest responders.",
              },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-[#00183D]/8 shadow-xs hover:shadow-md transition relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-lg bg-[#2686F6]/10 text-[#1565CD] font-extrabold text-sm">
                    {step.num}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#FAF8F3] text-[#1565CD] flex items-center justify-center">
                    <step.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-bold text-xl text-[#00183D] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#00183D]/70 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. MISSION SPOTLIGHT ==================== */}
      <section id="about" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Animated Blob Photo Frame */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                <div className="absolute inset-2 bg-[#D0F0E2] animate-blob opacity-80" />

                <div className="relative w-[88%] h-[88%] overflow-hidden animate-blob shadow-2xl border-4 border-white z-10 bg-[#FAF8F3]">
                  <img
                    src="/community-boy.png"
                    alt="Built for Nigerian Communities"
                    className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="absolute bottom-3 left-2 sm:left-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg border border-[#00183D]/10 flex items-center gap-3">
                  <span className="relative flex h-3 w-3 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1565CD] opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1565CD]" />
                  </span>
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-[#00183D]">
                      Built for Nigerian Communities
                    </p>
                    <p className="text-[11px] text-[#00183D]/70 flex items-center gap-1">
                      <SignalHigh className="w-3 h-3 text-[#1565CD]" />
                      Works even in low-signal areas
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Copy & 3 Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00183D] leading-tight">
                Safety shouldn’t be a{" "}
                <span className="italic text-[#1565CD]">privilege.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#00183D]/75 leading-relaxed max-w-2xl">
                LIMBUZZ is a technology platform building safer communities,
                starting with Nigeria. We believe everyone deserves fast,
                reliable emergency support that sends alerts, shares live
                location, and initiates calls—even when mobile data is down or
                network signal is weak.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                {[
                  { icon: Shield, label: "Safer Individuals" },
                  { icon: Users, label: "Stronger Communities" },
                  { icon: Globe, label: "A Safer Nigeria" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF8F3] border border-[#00183D]/5 hover:-translate-y-0.5 transition"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#D0F0E2] text-[#00183D] flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm text-[#00183D]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. TOOLS BAR ("SAFETY AT YOUR FINGERTIPS") ==================== */}
      <section id="fingertips" className="py-16 bg-[#FAF8F3] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[32px] p-8 sm:p-12 border border-[#00183D]/8 shadow-xs grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#00183D]">
                Safety at your{" "}
                <span className="italic text-[#1565CD]">fingertips.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#00183D]/70 leading-relaxed">
                The tools you need to reach out quickly in an emergency.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { icon: WifiOff, label: "Works Offline" },
                { icon: MessageSquare, label: "Emergency SMS" },
                { icon: PhoneCall, label: "Automatic Call" },
                { icon: MapPin, label: "Location Sharing" },
                { icon: History, label: "Emergency History" },
              ].map((tool, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF8F3] rounded-2xl p-4 flex flex-col items-center text-center gap-3 border border-[#00183D]/5 hover:border-[#1565CD]/30 hover:-translate-y-0.5 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D0F0E2] text-[#00183D] flex items-center justify-center">
                    <tool.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#00183D] leading-tight">
                    {tool.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. PARTNERSHIPS & COLLABORATIONS ==================== */}
      <section id="partnerships" className="py-12 bg-[#FAF8F3] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#00183D]/8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#D0F0E2] text-[#00183D] flex items-center justify-center shrink-0">
                <Handshake className="w-7 h-7" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#00183D]">
                  Partnerships & Collaborations
                </h2>
                <p className="text-sm sm:text-base text-[#00183D]/70 mt-1 max-w-xl">
                  Work with us to build safer communities through technology,
                  response and awareness.
                </p>
              </div>
            </div>

            <a
              href="mailto:info@limbuzztech.com?subject=LIMBUZZ%20Partnership%20Inquiry"
              className="px-7 py-3.5 rounded-full bg-[#00183D] text-white font-semibold text-sm flex items-center gap-2.5 hover:bg-[#1565CD] transition shrink-0"
            >
              Partner with LIMBUZZ
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 8. FAQ ACCORDION ==================== */}
      <section id="faq" className="py-20 bg-[#FAF8F3] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#1565CD]">
                FREQUENTLY ASKED QUESTIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00183D]">
                Got <span className="italic text-[#1565CD]">questions?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#00183D]/70 pt-2">
                Everything you need to know about how LIMBUZZ keeps you
                connected when it matters most.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#00183D]/8 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-base text-[#00183D] hover:text-[#1565CD] transition cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className="w-8 h-8 rounded-full bg-[#FAF8F3] flex items-center justify-center shrink-0 text-[#1565CD]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#00183D]/75 leading-relaxed border-t border-gray-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 9. DARK NAVY COMMUNITY BANNER ==================== */}
      <section id="community" className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-[#00183D] rounded-[32px] p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#D0F0E2] flex items-center justify-center shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D0F0E2] mb-1">
                Join the LIMBUZZ
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                Community
              </h2>
            </div>
          </div>

          {/* Vertical demarcating line */}
          <div className="hidden lg:block w-[2px] h-16 bg-[#D0F0E2]/70 rounded-full shrink-0" />
          <div className="block lg:hidden w-[2px] h-10 bg-[#D0F0E2]/70 rounded-full" />

          <p className="text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
            Be part of a growing network of people who care about personal
            safety and look out for one another.
          </p>

          <a
            href="mailto:info@limbuzztech.com?subject=Join%20LIMBUZZ%20Community"
            className="px-7 py-3.5 rounded-full bg-[#D0F0E2] text-[#00183D] font-bold text-sm flex items-center gap-2.5 hover:bg-white transition shrink-0"
          >
            Join Community
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ==================== 10. FOOTER (uses limbuzz-logo-transparent.png) ==================== */}
      <footer className="bg-[#00183D] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="space-y-4">
              {/* Transparent Footer Logo */}
              <div className="inline-flex items-center">
                <img
                  src={TRANSPARENT_LOGO_SRC}
                  alt="LIMBUZZ"
                  className="h-10 w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
                <span>Connect with us</span>
                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#2686F6] text-white flex items-center justify-center transition"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  ))}
                </div>
                <a
                  href="mailto:info@limbuzztech.com"
                  className="text-xs text-[#D0F0E2] hover:underline"
                >
                  info@limbuzztech.com
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-white/80 font-medium">
              <a href="#" className="hover:text-white">
                Home
              </a>
              <a href="#how-it-works" className="hover:text-white">
                How it Works
              </a>
              <a href="#fingertips" className="hover:text-white">
                Features
              </a>
              <a href="#about" className="hover:text-white">
                About
              </a>
              <a href="#partnerships" className="hover:text-white">
                Partnerships
              </a>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © 2026 LIMBUZZ Technologies and Innovations Ltd. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================== MODAL 1: DOWNLOAD APP ==================== */}
      {downloadModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#00183D]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setDownloadModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#D0F0E2] text-[#00183D] flex items-center justify-center mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#00183D]">
              Get the LIMBUZZ App
            </h3>
            <p className="text-sm text-[#00183D]/70 mt-1 mb-6">
              Choose your device platform below to get started.
            </p>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl border-2 border-[#1565CD] bg-[#1565CD]/5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-base text-[#00183D]">Android</p>
                  <p className="text-xs text-[#00183D]/70">
                    Direct APK Download
                  </p>
                </div>
                <a
                  href={ANDROID_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#00183D] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-[#1565CD] transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download App
                </a>
              </div>

              <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-4 opacity-80">
                <div>
                  <p className="font-bold text-base text-[#00183D]">
                    iOS (iPhone)
                  </p>
                  <p className="text-xs text-[#00183D]/60">Apple App Store</p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#D0F0E2] text-[#00183D] text-xs font-bold">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL 2: WATCH DEMO (GOOGLE DRIVE EMBED) ==================== */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#00183D]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-5 sm:p-6 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-[#00183D]">
                See LIMBUZZ in Action
              </h3>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden bg-[#00183D]">
              <iframe
                src={DEMO_VIDEO_EMBED_URL}
                className="w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="LIMBUZZ Emergency SOS Demo"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}