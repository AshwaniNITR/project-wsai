"use client";

import React from "react";

interface SeminarLogoProps {
  className?: string;
  size?: number;
}

export default function SeminarLogo({
  className = "",
  size = 52,
}: SeminarLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ECE AI/ML & Quantum Antenna/RF Seminar Emblem"
    >
      <defs>
        <linearGradient id="semLogoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="semLogoTeal" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <radialGradient id="semCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="60%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
      </defs>

      <circle
        cx="60"
        cy="60"
        r="54"
        fill="#FFFDF9"
        stroke="url(#semLogoGrad1)"
        strokeWidth="3.8"
      />
      <circle
        cx="60"
        cy="60"
        r="47"
        stroke="#0f766e"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.65"
      />

      {/* Orthogonal RF & Quantum Signal Arcs */}
      <ellipse
        cx="60"
        cy="60"
        rx="40"
        ry="15"
        transform="rotate(-28 60 60)"
        stroke="url(#semLogoTeal)"
        strokeWidth="2.4"
      />
      <ellipse
        cx="60"
        cy="60"
        rx="40"
        ry="15"
        transform="rotate(28 60 60)"
        stroke="#c2410c"
        strokeWidth="2.2"
        opacity="0.88"
      />

      {/* Copper Microstrip Patch Antenna */}
      <path d="M60 88 L60 44" stroke="#1c1917" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="48" y="78" width="24" height="10" rx="2.5" fill="#1c1917" />
      <polygon
        points="60,34 70,44 60,54 50,44"
        fill="url(#semCoreGlow)"
        stroke="#1c1917"
        strokeWidth="1.8"
      />

      {/* RF Radiation Wavefronts */}
      <path d="M42 32 C48 22, 72 22, 78 32" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 25 C44 11, 76 11, 86 25" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />

      {/* PCB Via / Neural Nodes */}
      <circle cx="26" cy="43" r="4.8" fill="#0f766e" stroke="#FFFDF9" strokeWidth="1.3" />
      <circle cx="94" cy="43" r="4.8" fill="#c2410c" stroke="#FFFDF9" strokeWidth="1.3" />
      <circle cx="28" cy="77" r="4.8" fill="#d97706" stroke="#FFFDF9" strokeWidth="1.3" />
      <circle cx="92" cy="77" r="4.8" fill="#14b8a6" stroke="#FFFDF9" strokeWidth="1.3" />
    </svg>
  );
}
