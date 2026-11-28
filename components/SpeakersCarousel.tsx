"use client";

import Link from "next/link";
import { Users, Building2, Mic2, Radio, ArrowRight } from "lucide-react";
import { SEMINAR_SPEAKERS, SeminarSpeaker } from "./seminarData";
import SeminarAvatar from "./SeminarAvatar";

const ACCENTS: ("cyan" | "rose" | "violet" | "emerald" | "amber")[] = [
  "cyan",
  "rose",
  "amber",
  "emerald",
  "violet",
];

const TAPE_ITEMS = [
  "TENTATIVE SPEAKERS",
  "MORE SPEAKERS TO BE ADDED",
  "HANDS-ON SIMULATION DEMOS BY ACADEMIA & INDUSTRY",
  "IITs • IISc • DRDO • NIT ROURKELA",
  "AI/ML & QUANTUM ANTENNA / RF DESIGN",
  "22–26 JAN 2027 • HYBRID MODE",
];

export default function SpeakersCarousel() {
  return (
    <section className="relative z-10 w-full bg-[#FFFDF9]/85 backdrop-blur-xl shadow-xl overflow-hidden border-y border-orange-200/80 marquee-pause-group">
      {/* Header Bar */}
      <div className="relative bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 py-4 px-6 flex flex-col sm:flex-row justify-between items-center gap-3 border-b border-amber-400/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 border border-amber-300/40 backdrop-blur-md rounded-xl flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5 text-amber-300" />
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="font-display text-2xl font-extrabold bg-gradient-to-r from-amber-100 via-white to-teal-200 bg-clip-text text-transparent">
                Tentative Speakers
              </h2>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-200 border border-amber-400/40">
                <Radio className="w-3 h-3 animate-pulse text-teal-300" />
                Live Roster Tape
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-amber-200 font-semibold">
              More speakers to be added • Hands-on simulation demos by academia &amp; industry
            </p>
          </div>
        </div>

        <Link
          href="/speaker"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-amber-300/35 text-xs font-mono font-semibold text-amber-100 transition-colors"
        >
          <span>Full Speaker Roster</span>
          <ArrowRight className="w-3.5 h-3.5 text-teal-300" />
        </Link>
      </div>

      {/* Top Continuous Marquee Tape Strip */}
      <div className="relative bg-stone-900 text-amber-100 py-2 overflow-hidden border-b border-orange-500/40 select-none">
        <div className="animate-marquee-ticker">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-6 pr-6">
              {TAPE_ITEMS.map((item, idx) => (
                <div key={`${dupIdx}-${idx}`} className="flex items-center gap-6">
                  <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-amber-200 whitespace-nowrap">
                    {item}
                  </span>
                  <span className="inline-block w-2 h-2 rotate-45 bg-gradient-to-br from-orange-500 to-teal-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Horizontal Speaker Cards Marquee Tape */}
      <div className="relative py-7 overflow-hidden">
        {/* Left & Right Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20" />

        <div className="animate-marquee-tape items-stretch">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-stretch gap-5 pr-5">
              {SEMINAR_SPEAKERS.map((speaker, index) => (
                <div
                  key={`${dupIdx}-${speaker._id}`}
                  className="w-[260px] sm:w-[290px] flex-shrink-0"
                >
                  <SpeakerCard
                    speaker={speaker}
                    accent={ACCENTS[index % ACCENTS.length]}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Reverse Telemetry Tape Strip */}
      <div className="relative bg-gradient-to-r from-teal-950 via-stone-900 to-orange-950 py-1.5 overflow-hidden border-t border-teal-500/30 select-none">
        <div className="animate-marquee-ticker-reverse">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-6 pr-6">
              {[...TAPE_ITEMS].reverse().map((item, idx) => (
                <div key={`${dupIdx}-rev-${idx}`} className="flex items-center gap-6">
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-teal-200/90 whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-orange-400 font-mono text-xs">//</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="h-1.5 w-full bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700" />
    </section>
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
    <div className="p-4 bg-[#FFFDF9]/95 backdrop-blur-xl rounded-2xl border-2 border-orange-200/75 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-teal-600 hover:shadow-xl group relative overflow-hidden h-full flex flex-col">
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
              <p className="text-[11px] text-stone-500 font-semibold font-mono uppercase tracking-wider">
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
