"use client";
import React from "react";

export const SeminarAuroraBackground = () => {
  const centerX = 800;
  const centerY = 500;
  const radii = [110, 210, 310, 410, 510, 620, 740, 870];
  const spokes = 24;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden h-full w-full pointer-events-none">
      {/* Warm Ceramic-Alabaster PCB Substrate Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#FFFDF9] to-[#F3ECE1]" />

      {/* Copper, Signal Teal & Terracotta Ambient Glows */}
      <div className="absolute -top-28 -left-24 w-[500px] h-[500px] bg-teal-500/18 rounded-full blur-3xl" />
      <div className="absolute top-1/4 -right-24 w-[480px] h-[480px] bg-orange-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-[460px] h-[460px] bg-amber-400/18 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 right-1/5 w-[500px] h-[500px] bg-teal-600/18 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-orange-300/12 rounded-full blur-3xl" />

      {/* Full-Viewport Copper & Signal Teal RF Smith-Chart Polar Grid */}
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="copperRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c2410c" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#d97706" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="tealRingGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0d9488" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0.48" />
          </linearGradient>
          <clipPath id="smithOuterClip">
            <circle cx={centerX} cy={centerY} r={740} />
          </clipPath>
        </defs>

        {/* Radial Azimuth Spokes */}
        {Array.from({ length: spokes }).map((_, idx) => {
          const angle = (idx / spokes) * Math.PI * 2;
          const x2 = centerX + Math.cos(angle) * 920;
          const y2 = centerY + Math.sin(angle) * 920;
          const isMajor = idx % 3 === 0;
          return (
            <line
              key={`spoke-${idx}`}
              x1={centerX}
              y1={centerY}
              x2={x2}
              y2={y2}
              stroke={isMajor ? "#c2410c" : "#0f766e"}
              strokeWidth={isMajor ? 1.35 : 0.9}
              strokeDasharray={isMajor ? undefined : "6 8"}
              opacity={isMajor ? 0.34 : 0.24}
            />
          );
        })}

        {/* Concentric Polar Rings */}
        {radii.map((r, idx) => (
          <circle
            key={`ring-${r}`}
            cx={centerX}
            cy={centerY}
            r={r}
            stroke={idx % 2 === 0 ? "url(#copperRingGrad)" : "url(#tealRingGrad)"}
            strokeWidth={idx % 2 === 0 ? 1.55 : 1.25}
            strokeDasharray={idx % 3 === 1 ? "10 8" : undefined}
          />
        ))}

        {/* Smith Chart Constant-R and Constant-X Families */}
        <g clipPath="url(#smithOuterClip)">
          {[185, 370, 555].map((off, i) => (
            <circle
              key={`smith-r-${i}`}
              cx={centerX + off}
              cy={centerY}
              r={740 - off}
              stroke={i === 1 ? "#c2410c" : "#0d9488"}
              strokeWidth="1.25"
              opacity="0.34"
            />
          ))}
          {[260, 520, 880].map((ry, i) => (
            <React.Fragment key={`smith-x-${i}`}>
              <circle
                cx={centerX + 740}
                cy={centerY - ry}
                r={ry}
                stroke={i % 2 === 0 ? "#d97706" : "#0f766e"}
                strokeWidth="1.15"
                strokeDasharray="8 6"
                opacity="0.30"
              />
              <circle
                cx={centerX + 740}
                cy={centerY + ry}
                r={ry}
                stroke={i % 2 === 0 ? "#ea580c" : "#14b8a6"}
                strokeWidth="1.15"
                strokeDasharray="8 6"
                opacity="0.30"
              />
            </React.Fragment>
          ))}
        </g>

        <circle cx={centerX} cy={centerY} r="10" stroke="#c2410c" strokeWidth="2" opacity="0.5" />
        <circle cx={centerX} cy={centerY} r="4" fill="#0f766e" opacity="0.65" />
      </svg>
    </div>
  );
};

export const CommitteesBackground = SeminarAuroraBackground;
