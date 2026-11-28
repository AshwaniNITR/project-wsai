"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import SeminarLogo from "./SeminarLogo";

const FULL_STAGES = [
  "01 // UNSEALING MONOGRAPH — SMITH-CHART POLAR GRID",
  "02 // TURNING FOLIO — QUANTUM QISKIT & RYDBERG KERNELS",
  "03 // RENDERING CH. III — PHYSICS-INFORMED EM SURROGATES",
  "04 // READY — ECE NIT ROURKELA • 22–26 JAN 2027",
];

const ROUTE_LABELS: Record<string, string> = {
  "/": "HOME MONOGRAPH OVERVIEW",
  "/about": "INSTITUTE & ECE DEPARTMENT",
  "/speaker": "TENTATIVE SPEAKERS & ROSTER",
  "/RegDet": "REGISTRATION FEES & BANK PORTAL",
  "/schedule": "SEMINAR SCHEDULE ARCHIVE",
  "/local": "ORGANIZING COMMITTEE",
  "/advisory": "RESOURCE PERSONS & ADVISORY",
  "/Sponsorship": "OUR SPONSORS & PARTNERS",
  "/callforspons": "CALL FOR SPONSORSHIP TIERS",
  "/announcements": "ANNOUNCEMENTS & BULLETINS",
};

interface SeminarLoaderProps {
  isRouteLoading?: boolean;
}

export default function SeminarLoader({
  isRouteLoading = false,
}: SeminarLoaderProps) {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const timerIdsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rafRef = useRef<number>(0);

  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(isRouteLoading ? 64 : 0);
  const [isRouteChange, setIsRouteChange] = useState(false);
  const [tilt, setTilt] = useState({ rx: 6, ry: -10 });

  const clearTimers = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    timerIdsRef.current.forEach(clearTimeout);
    timerIdsRef.current = [];
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isRouteLoading) {
      if (prefersReducedMotion) {
        setProgress(75);
        return;
      }
      const start = performance.now();
      const pulseStep = (now: number) => {
        const wave = 42 + Math.round(((Math.sin((now - start) / 420) + 1) / 2) * 44);
        setProgress(wave);
        rafRef.current = requestAnimationFrame(pulseStep);
      };
      rafRef.current = requestAnimationFrame(pulseStep);
      return clearTimers;
    }

    const isInitialLoad = prevPathnameRef.current === null;
    if (!isInitialLoad && prevPathnameRef.current === pathname) {
      return;
    }
    prevPathnameRef.current = pathname;

    clearTimers();
    setIsRouteChange(!isInitialLoad);
    setVisible(true);
    setProgress(isInitialLoad ? 2 : 12);

    if (prefersReducedMotion) {
      setProgress(100);
      const t = setTimeout(() => setVisible(false), 180);
      timerIdsRef.current.push(t);
      return clearTimers;
    }

    const duration = isInitialLoad ? 2350 : 1050;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-in-out cubic progression so cover swing & page flips feel natural
      const eased =
        ratio < 0.5
          ? 4 * ratio * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 3) / 2;
      const startVal = isInitialLoad ? 2 : 12;
      setProgress(Math.round(startVal + eased * (100 - startVal)));

      if (ratio < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    const hideTimer = setTimeout(() => setVisible(false), duration + 260);
    timerIdsRef.current.push(hideTimer);

    return clearTimers;
  }, [pathname, isRouteLoading]);

  const handleSkip = () => {
    clearTimers();
    setVisible(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-14, Math.min(14, 6 - ny * 16)),
      ry: Math.max(-20, Math.min(20, -8 + nx * 20)),
    });
  };

  // Drive cover & inner 3D pages directly from live progress (0 -> 100)
  const coverProgress = Math.max(0, Math.min(1, (progress - 10) / 55));
  const coverAngle = -(coverProgress * 162);

  const page1Progress = Math.max(0, Math.min(1, (progress - 30) / 30));
  const page1Angle = -(page1Progress * 158);

  const page2Progress = Math.max(0, Math.min(1, (progress - 48) / 28));
  const page2Angle = -(page2Progress * 154);

  const page3Progress = Math.max(0, Math.min(1, (progress - 65) / 25));
  const page3Angle = -(page3Progress * 148);

  const bookUnfoldShift = coverProgress * 46; // Center the open spread visually as cover opens left
  const bookZoomOut = progress >= 95 ? 1.07 : 1;

  const stageIdx =
    progress < 30 ? 0 : progress < 60 ? 1 : progress < 92 ? 2 : 3;
  const routeLabel = ROUTE_LABELS[pathname || "/"] || "ECE SEMINAR SECTION";
  const statusLine = isRouteChange
    ? progress < 88
      ? `OPENING CHAPTER // ${routeLabel}`
      : `CHAPTER READY // ${routeLabel}`
    : FULL_STAGES[stageIdx];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="seminar-3d-book-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF7F2] text-stone-900 overflow-hidden select-none px-4"
          aria-live="polite"
          aria-label="Loading ECE Seminar"
        >
          {/* Ambient Copper & Signal Teal Background Glows */}
          <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-teal-500/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-orange-500/20 blur-3xl" />

          {/* Subtle RF Polar Sketch Backdrop */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45">
            <svg
              viewBox="0 0 600 600"
              className="w-[560px] h-[560px] max-w-[94vw] max-h-[94vw]"
              fill="none"
            >
              <circle
                cx="300"
                cy="300"
                r="130"
                stroke="#c2410c"
                strokeWidth="1"
                strokeDasharray="6 6"
                opacity="0.4"
              />
              <circle
                cx="300"
                cy="300"
                r="205"
                stroke="#0f766e"
                strokeWidth="1.2"
                strokeDasharray="10 8"
                opacity="0.38"
              />
              <circle
                cx="300"
                cy="300"
                r="275"
                stroke="#d97706"
                strokeWidth="1"
                strokeDasharray="4 8"
                opacity="0.32"
              />
            </svg>
          </div>

          {/* 3D HARDCOVER BOOK SCENE */}
          <div className="relative z-10 flex flex-col items-center max-w-lg w-full">
            <div
              className="relative mb-6 sm:mb-7 flex items-center justify-center"
              style={{ perspective: "1450px" }}
            >
              {/* Dynamic Soft Floor Shadow Under Book */}
              <div
                className="pointer-events-none absolute -bottom-5 w-48 sm:w-56 h-7 rounded-full bg-stone-900/20 blur-xl transition-transform duration-200"
                style={{
                  transform: `translateX(${bookUnfoldShift * 0.35}px) scale(${
                    0.95 + coverProgress * 0.25
                  })`,
                }}
              />

              {/* 3D Book Assembly */}
              <div
                className="relative w-[180px] sm:w-[225px] h-[245px] sm:h-[295px] transition-transform duration-200 ease-out preserve-3d"
                style={{
                  transform: `translateX(${bookUnfoldShift}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${bookZoomOut})`,
                }}
              >
                {/* BACK HARDCOVER BOARD */}
                <div
                  className="absolute inset-0 rounded-r-2xl rounded-l-sm bg-gradient-to-br from-stone-900 via-orange-950 to-teal-950 border-2 border-amber-500/45 shadow-2xl"
                  style={{ transform: "translateZ(-16px)" }}
                />

                {/* RIGHT-EDGE STACKED PAPER BLOCK THICKNESS */}
                <div
                  className="absolute top-1.5 bottom-1.5 right-0 w-[18px] bg-gradient-to-r from-[#E4D9C7] via-[#F5EFE4] to-[#DCD0BD] border-y border-stone-400/50"
                  style={{
                    transformOrigin: "right center",
                    transform: "rotateY(90deg) translateZ(0px) translateX(8px)",
                  }}
                />

                {/* LEFT HARDCOVER SPINE WALL */}
                <div
                  className="absolute top-0 bottom-0 left-0 w-[22px] rounded-l-sm bg-gradient-to-b from-stone-900 via-orange-900 to-teal-950 border-y border-l border-amber-400/60 flex flex-col items-center justify-between py-4"
                  style={{
                    transformOrigin: "left center",
                    transform: "rotateY(-90deg) translateZ(11px) translateX(-5px)",
                  }}
                >
                  <span className="w-3 h-0.5 bg-amber-400/80 rounded-full" />
                  <span className="w-3 h-0.5 bg-teal-300/80 rounded-full" />
                  <span className="w-3 h-0.5 bg-amber-400/80 rounded-full" />
                </div>

                {/* BASE INNER RIGHT PAGE (FINAL REVEALED SPREAD PLATE) */}
                <div
                  className="absolute inset-y-1.5 left-1 right-1.5 rounded-r-xl bg-gradient-to-br from-[#FFFDF8] via-[#FAF7F2] to-[#F3ECE1] border border-orange-200/90 shadow-inner p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden"
                  style={{ transform: "translateZ(-4px)" }}
                >
                  <div className="flex items-center justify-between border-b border-orange-200/80 pb-1.5">
                    <span className="font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-teal-800">
                      Vol. 2027 • Ready
                    </span>
                    <span className="font-mono text-[8px] font-bold text-orange-700">
                      ECE • NITR
                    </span>
                  </div>

                  {/* Etched Glowing Quantum + Antenna Diagram inside Book Plate */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center my-1">
                    <svg viewBox="0 0 120 96" className="w-24 sm:w-28 h-20 sm:h-24" fill="none">
                      <circle cx="60" cy="48" r="34" stroke="#0f766e" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
                      <circle cx="60" cy="48" r="22" stroke="#c2410c" strokeWidth="1.4" opacity="0.7" />
                      <ellipse cx="60" cy="48" rx="34" ry="12" transform="rotate(-24 60 48)" stroke="#d97706" strokeWidth="1.4" />
                      <ellipse cx="60" cy="48" rx="34" ry="12" transform="rotate(24 60 48)" stroke="#0f766e" strokeWidth="1.4" />
                      <polygon points="60,36 70,48 60,60 50,48" fill="#c2410c" stroke="#1c1917" strokeWidth="1.2" />
                    </svg>
                    <p className="font-display text-[11px] sm:text-xs font-extrabold text-stone-900 leading-tight mt-1">
                      AI/ML &amp; Quantum RF Seminar
                    </p>
                    <p className="font-mono text-[8px] sm:text-[9px] text-teal-800 font-bold mt-0.5">
                      22–26 Jan 2027 • Hybrid Mode
                    </p>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-orange-700 via-amber-500 to-teal-700" />
                </div>

                {/* TURNING LEAF 3: CH. III */}
                <div
                  className="absolute inset-y-1.5 left-1 right-1.5 preserve-3d pointer-events-none"
                  style={{
                    transformOrigin: "left center",
                    transform: `translateZ(-1px) rotateY(${page3Angle}deg)`,
                  }}
                >
                  <div className="absolute inset-0 backface-hidden rounded-r-xl bg-[#FFFDF8] border border-teal-200/80 shadow-md p-3.5 flex flex-col justify-between">
                    <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-orange-700">
                      Ch. III // Edge ML &amp; Rydberg
                    </span>
                    <div className="space-y-1.5 opacity-80">
                      <div className="h-1.5 w-4/5 rounded bg-teal-700/25" />
                      <div className="h-1.5 w-full rounded bg-stone-300/70" />
                      <div className="h-1.5 w-3/4 rounded bg-orange-700/25" />
                    </div>
                    <span className="font-mono text-[8px] text-stone-400">p. 03</span>
                  </div>
                  <div
                    className="absolute inset-0 backface-hidden rounded-l-xl bg-[#F6EFE3] border border-stone-200/80 p-3"
                    style={{ transform: "rotateY(180deg)" }}
                  />
                </div>

                {/* TURNING LEAF 2: CH. II */}
                <div
                  className="absolute inset-y-1.5 left-1 right-1.5 preserve-3d pointer-events-none"
                  style={{
                    transformOrigin: "left center",
                    transform: `translateZ(2px) rotateY(${page2Angle}deg)`,
                  }}
                >
                  <div className="absolute inset-0 backface-hidden rounded-r-xl bg-[#FFFDF8] border border-orange-200/80 shadow-md p-3.5 flex flex-col justify-between">
                    <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-teal-800">
                      Ch. II // Quantum &amp; Qiskit
                    </span>
                    <div className="flex justify-center">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-teal-600/60 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-orange-600" />
                      </div>
                    </div>
                    <span className="font-mono text-[8px] text-stone-400">p. 02</span>
                  </div>
                  <div
                    className="absolute inset-0 backface-hidden rounded-l-xl bg-[#F6EFE3] border border-stone-200/80 p-3 flex items-end"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <span className="font-mono text-[8px] text-stone-500">Quantum Electromagnetics</span>
                  </div>
                </div>

                {/* TURNING LEAF 1: CH. I */}
                <div
                  className="absolute inset-y-1.5 left-1 right-1.5 preserve-3d pointer-events-none"
                  style={{
                    transformOrigin: "left center",
                    transform: `translateZ(5px) rotateY(${page1Angle}deg)`,
                  }}
                >
                  <div className="absolute inset-0 backface-hidden rounded-r-xl bg-[#FFFDF8] border border-orange-200/90 shadow-md p-3.5 flex flex-col justify-between">
                    <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-orange-800">
                      Ch. I // AI/ML Antenna Synthesis
                    </span>
                    <div className="space-y-2">
                      <div className="h-12 rounded-lg bg-gradient-to-r from-orange-100 via-amber-50 to-teal-100 border border-orange-200/70" />
                      <div className="h-1.5 w-5/6 rounded bg-stone-300/80" />
                      <div className="h-1.5 w-2/3 rounded bg-stone-300/60" />
                    </div>
                    <span className="font-mono text-[8px] text-stone-400">p. 01</span>
                  </div>
                  <div
                    className="absolute inset-0 backface-hidden rounded-l-xl bg-[#F7F1E7] border border-orange-200/80 p-3.5 flex flex-col justify-between"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <span className="font-mono text-[8px] font-bold text-teal-800 uppercase">
                      Preface
                    </span>
                    <p className="font-display text-[10px] font-bold text-stone-700 leading-snug">
                      5-Day National Hybrid Seminar • NIT Rourkela
                    </p>
                  </div>
                </div>

                {/* HINGED 3D HARDCOVER FRONT COVER */}
                <div
                  className="absolute inset-0 preserve-3d pointer-events-none"
                  style={{
                    transformOrigin: "left center",
                    transform: `translateZ(9px) rotateY(${coverAngle}deg)`,
                  }}
                >
                  {/* OUTER EMBOSSED COVER FACE */}
                  <div className="absolute inset-0 backface-hidden rounded-r-2xl rounded-l-sm bg-gradient-to-br from-stone-900 via-orange-950 to-teal-950 border-2 border-amber-400/70 shadow-2xl p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
                    {/* Decorative Brass Corner Clasps */}
                    <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-amber-400/80 rounded-tr" />
                    <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-amber-400/80 rounded-br" />

                    {/* Stitched Inner Cover Frame */}
                    <div className="flex-1 rounded-xl border border-amber-400/35 bg-white/[0.03] p-3 flex flex-col items-center justify-between text-center">
                      <span className="font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] text-amber-300">
                        NIT Rourkela • ECE
                      </span>

                      <div className="relative my-1">
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-orange-500/25 via-amber-400/20 to-teal-400/25 blur-md" />
                        <div className="relative p-2 rounded-full bg-[#FFFDF9] border-2 border-amber-400/80 shadow-lg">
                          <SeminarLogo size={64} />
                        </div>
                      </div>

                      <div>
                        <p className="font-display text-xs sm:text-sm font-black tracking-tight bg-gradient-to-r from-amber-100 via-white to-teal-200 bg-clip-text text-transparent leading-tight">
                          AI/ML &amp; Quantum RF Monograph
                        </p>
                        <p className="font-mono text-[8px] sm:text-[9px] text-amber-200/85 mt-1">
                          22–26 JAN 2027 • HYBRID
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* INNER FRONT COVER BOOKPLATE (EX LIBRIS) */}
                  <div
                    className="absolute inset-0 backface-hidden rounded-l-2xl rounded-r-sm bg-gradient-to-bl from-[#FAF5EC] to-[#EFE5D6] border-2 border-orange-300/80 p-3.5 sm:p-4 flex flex-col items-center justify-between text-center shadow-inner"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-orange-800 border-b border-orange-300/70 pb-1 w-full">
                      Ex Libris • Monograph
                    </span>
                    <div className="p-2.5 rounded-xl border border-dashed border-teal-700/40 bg-[#FFFDF9]/80">
                      <p className="font-display text-[11px] font-extrabold text-stone-900">
                        Dept. of ECE
                      </p>
                      <p className="font-mono text-[8px] font-semibold text-teal-800 mt-0.5">
                        CEM Lab Research Seminar
                      </p>
                    </div>
                    <span className="font-mono text-[8px] font-bold text-stone-500">
                      Rourkela, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Seminar Title & Telemetry Bar Beneath the 3D Book */}
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-teal-800 bg-teal-50/90 border border-teal-300/80 px-3.5 py-1 rounded-full mb-2.5 shadow-sm">
              NIT Rourkela • Dept. of ECE
            </span>

            <h2 className="font-display text-lg sm:text-2xl font-black text-center tracking-tight bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
              AI/ML &amp; Quantum Technology for Antenna/RF Design
            </h2>

            <div className="w-full max-w-sm mt-4">
              <div className="h-2.5 w-full rounded-full bg-[#ECE4D7] border border-orange-200/80 overflow-hidden p-0.5 shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-700 via-amber-500 to-teal-700 transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-2 gap-2">
                <span className="font-mono text-[10px] font-bold text-stone-600 tracking-wider truncate">
                  {statusLine}
                </span>
                <span className="font-mono text-[11px] font-extrabold text-orange-700 shrink-0">
                  {progress}%
                </span>
              </div>
            </div>

            {!isRouteLoading && (
              <button
                type="button"
                onClick={handleSkip}
                className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-stone-500 hover:text-orange-700 transition-colors cursor-pointer"
              >
                Skip Intro →
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
