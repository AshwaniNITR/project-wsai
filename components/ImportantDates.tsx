"use client";

import { useState, useEffect, useRef } from "react";
import { Calendar } from "lucide-react";
import { SEMINAR_IMPORTANT_DATES } from "./seminarData";

export default function ImportantDatesSlider() {
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const getDaysRemaining = (date: Date, statusOverride?: string) => {
    if (statusOverride) return statusOverride;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Completed";
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    return `${diffDays} days`;
  };

  const getStatusColor = (date: Date, statusOverride?: string) => {
    if (statusOverride)
      return "bg-gradient-to-r from-teal-700 via-teal-600 to-orange-600";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "bg-gradient-to-r from-stone-500 to-stone-600";
    if (diffDays <= 7) return "bg-gradient-to-r from-amber-600 to-orange-700";
    return "bg-gradient-to-r from-teal-700 to-emerald-600";
  };

  useEffect(() => {
    if (!sliderRef.current) return;
    sliderRef.current.style.animationPlayState = isPaused ? "paused" : "running";
  }, [isPaused]);

  const calculateAnimationDuration = () => 12 + SEMINAR_IMPORTANT_DATES.length * 2.5;
  const allItems = [...SEMINAR_IMPORTANT_DATES, ...SEMINAR_IMPORTANT_DATES];

  return (
    <div
      className="relative z-10 w-full bg-[#FFFDF9]/80 backdrop-blur-xl shadow-xl overflow-hidden border-y border-orange-200/80"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative bg-gradient-to-r from-stone-900 via-teal-950 to-orange-950 py-4 px-6 flex justify-center items-center border-b border-amber-400/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 border border-amber-300/40 backdrop-blur-md rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-amber-300" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-center bg-gradient-to-r from-amber-100 via-white to-teal-200 bg-clip-text text-transparent">
            Important Dates
          </h2>
        </div>
      </div>

      <div className="relative overflow-hidden py-6">
        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>

        <div
          ref={sliderRef}
          className="flex w-[200%]"
          style={{
            animation: `scroll ${calculateAnimationDuration()}s linear infinite`,
            width: "fit-content",
          }}
        >
          {allItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex-shrink-0 min-w-[240px] sm:min-w-[270px] md:min-w-[300px] p-4 mx-3 bg-[#FFFDF9]/95 backdrop-blur-xl rounded-2xl border-2 border-orange-200/70 shadow-lg hover:shadow-orange-500/20 transition-all duration-300 hover:scale-105 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-50/60 via-amber-50/40 to-orange-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex justify-between items-start gap-2 mb-3">
                  <h3 className="text-base font-bold text-stone-900 leading-tight">
                    {item.title}
                  </h3>
                  <span
                    className={`font-mono text-xs px-3 py-1 rounded-full text-white font-bold shadow-sm ${getStatusColor(
                      item.date,
                      item.statusOverride
                    )} whitespace-nowrap`}
                  >
                    {getDaysRemaining(item.date, item.statusOverride)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-700 flex-shrink-0" />
                  <p className="font-mono text-teal-800 font-bold">{item.displayDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
