"use client";

import React from "react";

interface SeminarAvatarProps {
  name: string;
  imageUrl?: string;
  sizeClass?: string;
  accent?: "cyan" | "indigo" | "violet" | "rose" | "emerald" | "amber";
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s*/i, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "EC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function SeminarAvatar({
  name,
  imageUrl,
  sizeClass = "w-24 h-24",
  accent = "cyan",
}: SeminarAvatarProps) {
  const initials = getInitials(name);

  const ringColors = {
    cyan: "from-teal-600 via-emerald-500 to-amber-500",
    indigo: "from-orange-700 via-amber-600 to-teal-700",
    violet: "from-amber-600 via-orange-600 to-stone-800",
    rose: "from-orange-600 via-red-600 to-amber-500",
    emerald: "from-teal-700 via-teal-500 to-orange-500",
    amber: "from-amber-500 via-orange-600 to-teal-700",
  }[accent];

  if (imageUrl && !imageUrl.includes("placeholder")) {
    return (
      <div
        className={`relative ${sizeClass} rounded-full p-[3px] bg-gradient-to-br ${ringColors} shadow-lg`}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-white">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${sizeClass} rounded-full p-[3px] bg-gradient-to-br ${ringColors} shadow-lg flex-shrink-0`}
    >
      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-stone-900 via-teal-950 to-orange-950 flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="#14b8a6"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="42"
            ry="16"
            transform="rotate(-30 50 50)"
            stroke="#f59e0b"
            strokeWidth="1.2"
          />
        </svg>
        <span className="relative z-10 font-display font-extrabold text-[#FFFDF9] tracking-wider text-xl md:text-2xl select-none">
          {initials}
        </span>
      </div>
    </div>
  );
}
