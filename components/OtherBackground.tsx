"use client";

import { SeminarAuroraBackground } from "./Background";
import Background3DCanvas from "./Background3DCanvas";

export default function OtherBackground() {
  return (
    <div className="fixed top-0 left-0 w-full min-h-full overflow-hidden pointer-events-none">
      <SeminarAuroraBackground />

      {/* Rotating Copper & Signal-Teal Aurora Ribbons */}
      <div className="fixed -top-36 left-1/5 w-[640px] h-[640px] rounded-full bg-gradient-to-tr from-teal-400/20 via-amber-300/18 to-orange-400/20 blur-3xl animate-[auroraSpin_22s_linear_infinite]" />
      <div className="fixed -bottom-40 right-1/6 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-orange-400/22 via-amber-300/18 to-teal-500/20 blur-3xl animate-[auroraSpinReverse_26s_linear_infinite]" />

      {/* Sweeping Copper & Teal Polar Phase-Array Sectors */}
      <div className="fixed inset-0 flex items-center justify-center opacity-70">
        <svg
          viewBox="0 0 1200 1200"
          className="w-[140vmax] h-[140vmax] animate-[polarSweep_20s_linear_infinite]"
          fill="none"
        >
          <defs>
            <linearGradient id="sweepBeamCopper" x1="50%" y1="50%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f766e" stopOpacity="0" />
              <stop offset="60%" stopColor="#14b8a6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#c2410c" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id="sweepBeamTeal" x1="50%" y1="50%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0" />
              <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <path d="M600 600 L1140 340 A600 600 0 0 1 1180 600 Z" fill="url(#sweepBeamCopper)" />
          <path d="M600 600 L60 860 A600 600 0 0 1 20 600 Z" fill="url(#sweepBeamTeal)" />

          <circle
            cx="600"
            cy="600"
            r="340"
            stroke="#0f766e"
            strokeWidth="2.2"
            strokeDasharray="24 46"
            opacity="0.45"
          />
          <circle
            cx="600"
            cy="600"
            r="490"
            stroke="#c2410c"
            strokeWidth="2.2"
            strokeDasharray="18 52"
            opacity="0.45"
          />
        </svg>
      </div>

      <Background3DCanvas />

      <div className="fixed top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#FAF7F2]/50 to-transparent" />

      <style jsx>{`
        @keyframes polarSweep {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes auroraSpin {
          from {
            transform: rotate(0deg) scale(1);
          }
          to {
            transform: rotate(360deg) scale(1.08);
          }
        }
        @keyframes auroraSpinReverse {
          from {
            transform: rotate(360deg) scale(1.08);
          }
          to {
            transform: rotate(0deg) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
