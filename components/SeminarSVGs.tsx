"use client";

import React from "react";

export function AntennaRadiationSVG({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="antLobeCopper" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="antPatchCopper" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      <circle cx="180" cy="180" r="145" stroke="#0f766e" strokeWidth="1" strokeDasharray="5 5" opacity="0.38" />
      <circle cx="180" cy="180" r="105" stroke="#c2410c" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
      <circle cx="180" cy="180" r="65" stroke="#d97706" strokeWidth="1" opacity="0.32" />
      <line x1="30" y1="180" x2="330" y2="180" stroke="#78716c" strokeWidth="1" opacity="0.35" />
      <line x1="180" y1="30" x2="180" y2="330" stroke="#78716c" strokeWidth="1" opacity="0.35" />

      <path
        d="M180 180 C130 135, 118 55, 180 32 C242 55, 230 135, 180 180 Z"
        fill="url(#antLobeCopper)"
        stroke="#0f766e"
        strokeWidth="2.5"
      />
      <path
        d="M180 180 C140 162, 85 130, 74 168 C65 198, 128 202, 180 180 Z"
        fill="#c2410c"
        fillOpacity="0.14"
        stroke="#c2410c"
        strokeWidth="1.8"
      />
      <path
        d="M180 180 C220 162, 275 130, 286 168 C295 198, 232 202, 180 180 Z"
        fill="#c2410c"
        fillOpacity="0.14"
        stroke="#c2410c"
        strokeWidth="1.8"
      />

      <rect x="115" y="210" width="130" height="86" rx="10" fill="#1c1917" fillOpacity="0.06" stroke="#0f766e" strokeWidth="2" />
      <rect x="132" y="226" width="36" height="24" rx="4" fill="url(#antPatchCopper)" opacity="0.9" />
      <rect x="192" y="226" width="36" height="24" rx="4" fill="url(#antPatchCopper)" opacity="0.9" />
      <rect x="132" y="260" width="36" height="24" rx="4" fill="url(#antPatchCopper)" opacity="0.9" />
      <rect x="192" y="260" width="36" height="24" rx="4" fill="url(#antPatchCopper)" opacity="0.9" />
      <path d="M150 250 V255 H210 V250 M180 255 V296" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
      <circle cx="180" cy="180" r="6" fill="#d97706" stroke="#1c1917" strokeWidth="2" />
    </svg>
  );
}

export function QuantumBlochCircuitSVG({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id="blochSphereTeal" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#99f6e4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.24" />
        </radialGradient>
      </defs>

      <circle cx="135" cy="135" r="88" fill="url(#blochSphereTeal)" stroke="#0f766e" strokeWidth="2.2" />
      <ellipse cx="135" cy="135" rx="88" ry="26" stroke="#c2410c" strokeWidth="1.6" strokeDasharray="5 4" />
      <ellipse cx="135" cy="135" rx="28" ry="88" stroke="#d97706" strokeWidth="1.4" opacity="0.6" />
      <line x1="135" y1="32" x2="135" y2="238" stroke="#1c1917" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.5" />
      <line x1="35" y1="135" x2="235" y2="135" stroke="#1c1917" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.4" />
      <line x1="135" y1="135" x2="195" y2="75" stroke="#c2410c" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="195" cy="75" r="7" fill="#c2410c" stroke="#FFFDF9" strokeWidth="2" />
      <circle cx="135" cy="135" r="5" fill="#1c1917" />
      <text x="128" y="25" fill="#1c1917" fontSize="13" fontWeight="700" fontFamily="monospace">|0⟩</text>
      <text x="128" y="255" fill="#1c1917" fontSize="13" fontWeight="700" fontFamily="monospace">|1⟩</text>
      <text x="205" y="72" fill="#c2410c" fontSize="13" fontWeight="700" fontFamily="monospace">|ψ⟩</text>

      <line x1="30" y1="274" x2="335" y2="274" stroke="#0f766e" strokeWidth="2" />
      <line x1="30" y1="302" x2="335" y2="302" stroke="#c2410c" strokeWidth="2" />
      <text x="8" y="278" fill="#1c1917" fontSize="11" fontWeight="700" fontFamily="monospace">q0</text>
      <text x="8" y="306" fill="#1c1917" fontSize="11" fontWeight="700" fontFamily="monospace">q1</text>

      <rect x="65" y="261" width="26" height="26" rx="5" fill="#0f766e" />
      <text x="73" y="279" fill="white" fontSize="14" fontWeight="700" fontFamily="monospace">H</text>

      <rect x="125" y="289" width="32" height="26" rx="5" fill="#c2410c" />
      <text x="131" y="306" fill="white" fontSize="12" fontWeight="700" fontFamily="monospace">Ry</text>

      <line x1="205" y1="274" x2="205" y2="302" stroke="#1c1917" strokeWidth="2.2" />
      <circle cx="205" cy="274" r="5" fill="#1c1917" />
      <circle cx="205" cy="302" r="10" stroke="#1c1917" strokeWidth="2" fill="white" />
      <line x1="198" y1="302" x2="212" y2="302" stroke="#1c1917" strokeWidth="2" />
      <line x1="205" y1="295" x2="205" y2="309" stroke="#1c1917" strokeWidth="2" />

      <rect x="270" y="261" width="30" height="26" rx="5" fill="#1c1917" />
      <path d="M277 281 A8 8 0 0 1 293 281" stroke="#f59e0b" strokeWidth="1.8" />
      <line x1="285" y1="281" x2="292" y2="269" stroke="#f59e0b" strokeWidth="1.8" />
    </svg>
  );
}

export function SmithChartSVG({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="150" cy="150" r="128" stroke="#0f766e" strokeWidth="2.5" fill="#FFFDF9" fillOpacity="0.7" />
      <line x1="22" y1="150" x2="278" y2="150" stroke="#1c1917" strokeWidth="1.4" opacity="0.45" />
      <circle cx="182" cy="150" r="96" stroke="#14b8a6" strokeWidth="1.2" opacity="0.7" />
      <circle cx="214" cy="150" r="64" stroke="#14b8a6" strokeWidth="1.2" opacity="0.7" />
      <circle cx="246" cy="150" r="32" stroke="#14b8a6" strokeWidth="1.2" opacity="0.7" />

      <path d="M278 150 A110 110 0 0 1 112 30" stroke="#d97706" strokeWidth="1.2" opacity="0.6" />
      <path d="M278 150 A110 110 0 0 0 112 270" stroke="#d97706" strokeWidth="1.2" opacity="0.6" />
      <path d="M278 150 A55 55 0 0 1 210 56" stroke="#d97706" strokeWidth="1.2" opacity="0.6" />
      <path d="M278 150 A55 55 0 0 0 210 244" stroke="#d97706" strokeWidth="1.2" opacity="0.6" />

      <path
        d="M72 195 C92 125, 130 92, 165 112 C185 124, 174 156, 150 150 C130 144, 128 118, 158 98"
        stroke="#c2410c"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="150" cy="150" r="6" fill="#0f766e" stroke="#1c1917" strokeWidth="2" />
      <circle cx="72" cy="195" r="4.5" fill="#c2410c" />
      <circle cx="158" cy="98" r="4.5" fill="#c2410c" />
      <text x="158" y="166" fill="#1c1917" fontSize="11" fontWeight="700" fontFamily="monospace">Z0 = 50Ω</text>
    </svg>
  );
}

export function NeuralNetEMSVG({ className = "w-full h-full" }: { className?: string }) {
  const layers = [
    [60, [60, 120, 180, 240]],
    [150, [85, 150, 215]],
    [240, [110, 190]],
    [310, [150]],
  ] as const;

  return (
    <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {layers.slice(0, -1).map(([x1, ys1], li) => {
        const [x2, ys2] = layers[li + 1];
        return ys1.flatMap((y1, i) =>
          ys2.map((y2, j) => (
            <line
              key={`${li}-${i}-${j}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={(i + j) % 2 === 0 ? "#0f766e" : "#c2410c"}
              strokeWidth="1.6"
              opacity="0.45"
            />
          ))
        );
      })}

      {layers.map(([x, ys], li) =>
        ys.map((y, i) => (
          <g key={`n-${li}-${i}`}>
            <circle
              cx={x}
              cy={y}
              r={li === 3 ? 16 : 12}
              fill={li === 0 ? "#0f766e" : li === 1 ? "#14b8a6" : li === 2 ? "#d97706" : "#c2410c"}
              stroke="#FFFDF9"
              strokeWidth="2.5"
            />
            <circle cx={x - 3} cy={y - 3} r="3.5" fill="white" opacity="0.55" />
          </g>
        ))
      )}

      <path d="M326 150 C334 132, 342 168, 352 150" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />
      <text x="36" y="278" fill="#1c1917" fontSize="11" fontWeight="700" fontFamily="monospace">
        Physics-Informed ML (Geometry → S11, Gain)
      </text>
    </svg>
  );
}

export function RydbergQuantumReceiverSVG({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="85" y="55" width="170" height="110" rx="18" fill="#fef3c7" fillOpacity="0.5" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="20" y1="110" x2="320" y2="110" stroke="#0f766e" strokeWidth="3.5" />
      <line x1="320" y1="98" x2="20" y2="98" stroke="#c2410c" strokeWidth="2.5" strokeDasharray="6 3" />
      <circle cx="170" cy="105" r="28" stroke="#d97706" strokeWidth="2" strokeDasharray="4 4" fill="#d97706" fillOpacity="0.14" />
      <circle cx="170" cy="105" r="8" fill="#1c1917" />
      <path d="M140 20 C155 34, 185 34, 200 20" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M150 34 C162 45, 178 45, 190 34" stroke="#c2410c" strokeWidth="2.4" strokeLinecap="round" />
      <text x="115" y="195" fill="#1c1917" fontSize="11" fontWeight="700" fontFamily="monospace">
        Rydberg RF Vapor Cell
      </text>
    </svg>
  );
}

export function EdgeMLBoardSVG({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="40" y="40" width="240" height="160" rx="14" fill="#1c1917" stroke="#0f766e" strokeWidth="2.5" />
      <path
        d="M235 65 H258 V80 H238 V95 H258 V110 H235"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="110" y="82" width="76" height="76" rx="8" fill="#292524" stroke="#14b8a6" strokeWidth="2" />
      <text x="122" y="124" fill="#fef3c7" fontSize="12" fontWeight="700" fontFamily="monospace">Edge AI</text>
      {[92, 108, 124, 140].map((y, i) => (
        <React.Fragment key={i}>
          <line x1="94" y1={y} x2="110" y2={y} stroke="#ea580c" strokeWidth="2.5" />
          <line x1="186" y1={y} x2="202" y2={y} stroke="#ea580c" strokeWidth="2.5" />
        </React.Fragment>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={i} cx={68 + i * 24} cy="182" r="4" fill="#f59e0b" />
      ))}
      <text x="58" y="65" fill="#99f6e4" fontSize="10" fontFamily="monospace">RPi / ESP32 / Arduino</text>
    </svg>
  );
}
