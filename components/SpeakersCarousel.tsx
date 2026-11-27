"use client";

import { useState, useEffect, useRef } from "react";
import { Users, Building2, Mic2 } from "lucide-react";
import { SEMINAR_SPEAKERS, SeminarSpeaker } from "./seminarData";
import SeminarAvatar from "./SeminarAvatar";

const ACCENTS: ("cyan" | "rose" | "violet" | "emerald" | "amber")[] = [
  "cyan",
  "rose",
  "amber",
  "emerald",
  "indigo",
].map((x) => x as "cyan" | "rose" | "violet" | "emerald" | "amber");

export default function SpeakersCarousel() {
  const [currentBatch, setCurrentBatch] = useState(0);
  const [nextBatch, setNextBatch] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [speakerBatches, setSpeakerBatches] = useState<SeminarSpeaker[][]>([]);
  const batchRef = useRef<NodeJS.Timeout | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const speakers = SEMINAR_SPEAKERS;
    const batches: SeminarSpeaker[][] = [];
    const batchSize = isMobile ? 2 : 4;

    for (let i = 0; i < speakers.length; i += batchSize) {
      const batch = speakers.slice(i, i + batchSize);
      if (batch.length < batchSize && i > 0) {
        let fillIndex = 0;
        while (batch.length < batchSize) {
          batch.push(speakers[fillIndex]);
          fillIndex = (fillIndex + 1) % speakers.length;
        }
      }
      batches.push(batch);
    }

    setSpeakerBatches(batches);
    setCurrentBatch(0);
    setNextBatch(batches.length > 1 ? 1 : 0);
  }, [isMobile]);

  useEffect(() => {
    if (speakerBatches.length <= 1) return;

    const rotateBatch = () => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentBatch((prev) => (prev + 1) % speakerBatches.length);
        setNextBatch((prev) => (prev + 1) % speakerBatches.length);
        setIsAnimating(false);
      }, 500);
    };

    batchRef.current = setInterval(rotateBatch, 5500);
    return () => {
      if (batchRef.current) clearInterval(batchRef.current);
    };
  }, [speakerBatches]);

  const handleMouseEnter = () => {
    if (batchRef.current) clearInterval(batchRef.current);
  };

  const handleMouseLeave = () => {
    if (speakerBatches.length <= 1) return;
    if (batchRef.current) clearInterval(batchRef.current);
    batchRef.current = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentBatch((prev) => (prev + 1) % speakerBatches.length);
        setNextBatch((prev) => (prev + 1) % speakerBatches.length);
        setIsAnimating(false);
      }, 500);
    }, 5500);
  };

  const currentSpeakers = speakerBatches[currentBatch] || [];
  const nextSpeakers = speakerBatches[nextBatch] || [];

  return (
    <div
      className="relative z-10 w-full bg-[#FFFDF9]/80 backdrop-blur-xl shadow-xl overflow-hidden border-b border-orange-200/80"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 py-4 px-6 flex justify-center items-center border-b border-amber-400/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 border border-amber-300/40 backdrop-blur-md rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-amber-300" />
          </div>
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold bg-gradient-to-r from-amber-100 via-white to-teal-200 bg-clip-text text-transparent">
              Tentative Speakers
            </h2>
            <p className="text-[11px] text-amber-200 font-semibold">
              More speakers to be added • Hands-on simulation demos by academia &amp; industry
            </p>
          </div>

          {speakerBatches.length > 1 && (
            <div className="absolute right-6 hidden sm:flex gap-1.5">
              {speakerBatches.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentBatch ? "bg-amber-300 w-5" : "bg-white/35 w-2"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="relative py-6 px-4 overflow-hidden">
        <div className="relative min-h-[300px] md:min-h-[290px] overflow-hidden">
          <div
            key={`current-${currentBatch}`}
            className={`absolute top-0 left-0 w-full transition-all duration-500 ease-in-out ${
              isAnimating ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            <div className={`grid ${isMobile ? "grid-cols-2" : "grid-cols-4"} gap-4`}>
              {currentSpeakers.map((speaker, index) => (
                <SpeakerCard
                  key={`${speaker._id}-${index}`}
                  speaker={speaker}
                  accent={ACCENTS[index % ACCENTS.length]}
                />
              ))}
            </div>
          </div>

          <div
            key={`next-${nextBatch}`}
            className={`absolute top-0 left-0 w-full transition-all duration-500 ease-in-out ${
              isAnimating
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0 pointer-events-none"
            }`}
          >
            <div className={`grid ${isMobile ? "grid-cols-2" : "grid-cols-4"} gap-4`}>
              {nextSpeakers.map((speaker, index) => (
                <SpeakerCard
                  key={`${speaker._id}-next-${index}`}
                  speaker={speaker}
                  accent={ACCENTS[index % ACCENTS.length]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-1.5 w-full bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700" />
    </div>
  );
}

function SpeakerCard({
  speaker,
  accent,
}: {
  speaker: SeminarSpeaker;
  accent: "cyan" | "rose" | "violet" | "emerald" | "amber";
}) {
  return (
    <div className="p-4 bg-[#FFFDF9]/95 backdrop-blur-xl rounded-2xl border-2 border-orange-200/70 shadow-lg transition-all duration-300 hover:scale-[1.03] hover:border-teal-500 group relative overflow-hidden h-full flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50/40 via-amber-50/30 to-orange-50/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="mb-3 flex justify-center flex-shrink-0">
          <SeminarAvatar
            name={speaker.name}
            imageUrl={speaker.imageUrl}
            sizeClass="w-20 h-20"
            accent={accent}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="font-display text-base font-extrabold text-center text-stone-900">
            {speaker.name}
          </h3>
          <div className="flex items-start justify-center gap-1 mt-1.5">
            <Building2 className="w-4 h-4 text-orange-700 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-stone-600 font-medium text-center line-clamp-2">
              {speaker.role}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-stone-200/80">
          <div className="flex items-start gap-1.5">
            <Mic2 className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-[11px] text-stone-500 font-semibold">
                Session Focus:
              </p>
              <p className="text-xs sm:text-sm text-stone-900 font-semibold line-clamp-2">
                {speaker.talkTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
