"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, MapPin, Cpu, Radio, Atom, ArrowRight } from "lucide-react";
import ImageSlider from "./ImageSlider";
import SeminarLogo from "./SeminarLogo";
import { SEMINAR_GALLERY_IMAGES, SEMINAR_INFO } from "./seminarData";

const Hero = () => {
  const [animationStates, setAnimationStates] = useState({
    desktopLayout: false,
    content: false,
    logo: false,
    text: false,
    dateBadge: false,
    locationSection: false,
  });

  useEffect(() => {
    const timers = [
      setTimeout(() => setAnimationStates((p) => ({ ...p, desktopLayout: true })), 80),
      setTimeout(() => setAnimationStates((p) => ({ ...p, content: true })), 160),
      setTimeout(() => setAnimationStates((p) => ({ ...p, logo: true })), 240),
      setTimeout(() => setAnimationStates((p) => ({ ...p, text: true })), 320),
      setTimeout(() => setAnimationStates((p) => ({ ...p, dateBadge: true })), 420),
      setTimeout(() => setAnimationStates((p) => ({ ...p, locationSection: true })), 520),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const topicPills = [
    {
      icon: Radio,
      label: "Antenna & RF Design",
      pillStyle: "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-300/80 text-orange-900",
      iconStyle: "text-orange-700",
    },
    {
      icon: Cpu,
      label: "Physics-Informed AI/ML",
      pillStyle: "bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-300/80 text-teal-900",
      iconStyle: "text-teal-700",
    },
    {
      icon: Atom,
      label: "Quantum Electromagnetics & Qiskit",
      pillStyle: "bg-gradient-to-r from-stone-100 to-amber-50 border-amber-300/80 text-stone-900",
      iconStyle: "text-amber-700",
    },
  ];

  return (
    <div
      id="home"
      className="relative z-10 overflow-hidden min-h-screen flex items-center justify-center pt-16"
    >
      {/* DESKTOP & TABLET LAYOUT */}
      <div
        className={`hidden md:flex min-h-screen w-full transition-all duration-700 ease-out ${
          animationStates.desktopLayout ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-full max-w-[1800px] mx-auto px-8 xl:px-14 py-8 flex flex-col justify-center items-center">
          <section
            className={`w-full max-w-6xl mx-auto transition-all duration-700 ease-out ${
              animationStates.content
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex flex-col items-center justify-center">
              <div
                className={`mb-4 mt-4 transition-all duration-500 ease-out ${
                  animationStates.logo ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <div className="relative p-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-xl border-2 border-orange-300/80 shadow-[0_14px_44px_rgba(194,65,12,0.16)]">
                  <SeminarLogo size={108} className="xl:w-32 xl:h-32" />
                </div>
              </div>

              <div
                className={`text-center flex flex-col items-center w-full transition-all duration-500 ease-out ${
                  animationStates.text ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
              >
                <div className="inline-flex items-center gap-2.5 font-mono text-xs xl:text-sm font-bold text-stone-900 tracking-wide backdrop-blur-md bg-[#FFFDF9]/90 border border-teal-400/70 shadow-md px-6 py-2 rounded-full">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-teal-600 to-orange-600 animate-pulse" />
                  <span>
                    {SEMINAR_INFO.headlinePrefix} • {SEMINAR_INFO.mode}
                  </span>
                </div>

                <div className="w-full flex justify-center mt-5">
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 xl:w-24 h-[3px] rounded-full bg-gradient-to-r from-teal-700 via-teal-500 to-amber-500" />
                    <span
                      className="font-display text-lg xl:text-2xl font-extrabold tracking-wide uppercase"
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, #0f766e 0%, #d97706 50%, #c2410c 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {SEMINAR_INFO.shortTitle}
                    </span>
                    <div className="w-12 xl:w-24 h-[3px] rounded-full bg-gradient-to-l from-orange-700 via-amber-500 to-teal-700" />
                  </div>
                </div>

                <h1
                  className="font-display mt-3 font-black leading-[1.05] tracking-tight text-transparent bg-clip-text drop-shadow-[0_8px_24px_rgba(194,65,12,0.14)] text-4xl lg:text-5xl xl:text-[3.8rem] 2xl:text-[4.3rem] max-w-5xl animate-spectrum"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #1c1917 0%, #c2410c 34%, #d97706 62%, #0f766e 100%)",
                  }}
                >
                  {SEMINAR_INFO.fullTitle}
                </h1>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  {topicPills.map((pill) => (
                    <div
                      key={pill.label}
                      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-md border shadow-sm text-xs xl:text-sm font-bold ${pill.pillStyle}`}
                    >
                      <pill.icon className={`w-4 h-4 ${pill.iconStyle}`} />
                      <span>{pill.label}</span>
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-6 flex flex-wrap items-center justify-center gap-4 transition-all duration-500 ease-out ${
                    animationStates.dateBadge
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                >
                  <div className="inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl border-2 border-teal-400/70 bg-[#FFFDF9]/90 backdrop-blur-md shadow-[0_8px_30px_rgba(15,118,110,0.14)]">
                    <Calendar className="w-5 h-5 text-orange-700" />
                    <span className="font-mono text-base xl:text-lg font-extrabold tracking-[0.05em] text-stone-900">
                      {SEMINAR_INFO.dates.toUpperCase()}
                    </span>
                  </div>

                  <Link
                    href="/RegDet"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 animate-spectrum text-white font-bold text-base shadow-xl hover:shadow-orange-600/30 hover:scale-105 transition-all duration-300"
                  >
                    <span>Register Now (Deadline: Jan 15, 2027)</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div
                  className={`mt-7 w-full transition-all duration-500 ease-out ${
                    animationStates.locationSection
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 xl:w-28 xl:h-28 mb-3">
                      <img
                        src="/nitlogo-removebg-preview.png"
                        alt="NIT Rourkela Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="backdrop-blur-md bg-[#FFFDF9]/85 border-2 border-orange-200/80 shadow-xl px-8 py-4 rounded-3xl max-w-3xl">
                      <p className="font-display text-lg xl:text-2xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-800 to-teal-800 bg-clip-text text-transparent leading-snug">
                        {SEMINAR_INFO.department}
                      </p>
                      <p className="text-sm xl:text-base font-bold text-teal-800 mt-1">
                        {SEMINAR_INFO.lab} • Coordinator: Dr. Sandip Ghosal
                      </p>
                      <p className="mt-2 text-sm xl:text-base text-stone-700 inline-flex items-center justify-center gap-1.5 leading-relaxed">
                        <MapPin className="w-4 h-4 text-orange-700 shrink-0" />
                        {SEMINAR_INFO.institute}, {SEMINAR_INFO.address}
                      </p>
                    </div>

                    <div className="w-full mt-6">
                      <ImageSlider images={SEMINAR_GALLERY_IMAGES} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* MOBILE LAYOUT */}
      <div className="md:hidden relative min-h-screen flex flex-col overflow-hidden w-full">
        <div className="flex-1 flex flex-col items-center justify-center px-5 py-8 text-center relative z-10">
          <div className="mb-3 mt-4 p-2.5 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-300 shadow-md">
            <SeminarLogo size={84} />
          </div>

          <p className="font-mono text-xs font-bold text-stone-900 tracking-wide px-4 py-1.5 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border border-teal-300 shadow-sm">
            {SEMINAR_INFO.headlinePrefix} • {SEMINAR_INFO.mode}
          </p>

          <h1
            className="font-display mt-4 leading-tight font-black text-transparent bg-clip-text text-3xl px-2 animate-spectrum"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #1c1917 0%, #c2410c 40%, #d97706 70%, #0f766e 100%)",
            }}
          >
            {SEMINAR_INFO.fullTitle}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border border-teal-300 shadow-sm">
            <Calendar className="w-4 h-4 text-orange-700" />
            <span className="font-mono text-sm font-extrabold tracking-wide text-stone-900">
              {SEMINAR_INFO.dates}
            </span>
          </div>

          <Link
            href="/RegDet"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white text-sm font-bold shadow-md"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="w-20 h-20 mt-6 mb-2">
            <img
              src="/nitlogo-removebg-preview.png"
              alt="NIT Rourkela Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="px-4 py-3 rounded-2xl bg-[#FFFDF9]/90 backdrop-blur-md border border-orange-200 shadow-sm">
            <p className="font-display text-base font-extrabold text-stone-900 leading-snug">
              {SEMINAR_INFO.department}
            </p>
            <p className="text-xs font-bold text-teal-800 mt-1">
              {SEMINAR_INFO.lab}
            </p>
            <p className="mt-1.5 text-xs text-stone-700 font-medium inline-flex items-start gap-1">
              <MapPin className="w-3.5 h-3.5 text-orange-700 shrink-0 mt-0.5" />
              {SEMINAR_INFO.institute}, {SEMINAR_INFO.address}
            </p>
          </div>

          <div className="w-full mt-6 mb-4 relative z-20">
            <ImageSlider images={SEMINAR_GALLERY_IMAGES} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
