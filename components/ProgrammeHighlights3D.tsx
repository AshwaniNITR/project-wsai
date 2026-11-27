"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, Atom, Layers, Award, Users } from "lucide-react";
import { SEMINAR_INFO } from "./seminarData";

const pillars = [
  {
    title: "Python & Qiskit Hands-On",
    tag: "Lab Module 01",
    desc: "Practical coding sessions building quantum circuits, variational algorithms, and ML workflows in Python and IBM Qiskit.",
    icon: Terminal,
    gradient: "from-teal-700 to-emerald-600",
    border: "border-teal-300/80 hover:shadow-teal-500/20",
    tagStyle: "bg-teal-50 border-teal-200 text-teal-800",
    dot: "bg-teal-600",
  },
  {
    title: "Quantum Antenna Toolbox",
    tag: "Lab Module 02",
    desc: "Dedicated introduction to Quantum Antenna Toolbox, quantum dot antenna arrays, and quantum electromagnetic modeling.",
    icon: Atom,
    gradient: "from-orange-700 to-amber-600",
    border: "border-orange-300/80 hover:shadow-orange-500/20",
    tagStyle: "bg-orange-50 border-orange-200 text-orange-800",
    dot: "bg-orange-600",
  },
  {
    title: "Edge ML Hardware Deployment",
    tag: "Lab Module 03",
    desc: "Live edge AI deployment demonstrations on Raspberry Pi, Arduino, and ESP-32 microcontrollers for smart RF sensing.",
    icon: Cpu,
    gradient: "from-amber-600 to-orange-700",
    border: "border-amber-300/80 hover:shadow-amber-500/20",
    tagStyle: "bg-amber-50 border-amber-200 text-amber-900",
    dot: "bg-amber-600",
  },
  {
    title: "Commercial EM Integration",
    tag: "Lab Module 04",
    desc: "Coupling commercial full-wave electromagnetic simulators with Physics-Informed ML for forward & inverse antenna design.",
    icon: Layers,
    gradient: "from-stone-800 to-teal-700",
    border: "border-stone-300/80 hover:shadow-stone-500/20",
    tagStyle: "bg-stone-100 border-stone-300 text-stone-800",
    dot: "bg-stone-700",
  },
];

function TiltCard({
  item,
  index,
}: {
  item: (typeof pillars)[number];
  index: number;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 14, ry: px * 14 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      style={{ perspective: "900px" }}
    >
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        className={`h-full rounded-3xl bg-[#FFFDF9]/92 backdrop-blur-xl border-2 ${item.border} shadow-xl p-6 transition-transform duration-200 ease-out flex flex-col justify-between`}
      >
        <div style={{ transform: "translateZ(24px)" }}>
          <div className="flex items-center justify-between mb-4">
            <div
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-lg`}
            >
              <item.icon className="w-6 h-6" />
            </div>
            <span
              className={`font-mono text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${item.tagStyle}`}
            >
              {item.tag}
            </span>
          </div>

          <h3 className="font-display text-lg font-extrabold text-stone-900 mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
        </div>

        <div
          style={{ transform: "translateZ(12px)" }}
          className="mt-5 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs font-bold text-teal-800"
        >
          <span>Hands-On &amp; Lecture Track</span>
          <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
        </div>
      </div>
    </motion.div>
  );
}

export default function ProgrammeHighlights3D() {
  return (
    <section className="relative py-14 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
            Hands-On Programme Pillars
          </h2>
          <p className="mt-2 text-stone-700 text-sm sm:text-base max-w-2xl mx-auto">
            Hover cards for 3D depth — practical toolchains bridging AI/ML,
            Quantum Electromagnetics, and embedded RF systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {pillars.map((item, idx) => (
            <TiltCard key={item.title} item={item} index={idx} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-teal-300/80 p-5 shadow-lg flex items-start gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white shrink-0 shadow">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-stone-900 text-base mb-1">
                Who Should Attend
              </h4>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {SEMINAR_INFO.targetAudience}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-stone-900 via-teal-950 to-orange-950 text-white p-5 shadow-xl flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-400/20 text-amber-300 shrink-0 border border-amber-300/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base mb-1">
                Course Completion Certificate
              </h4>
              <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
                {SEMINAR_INFO.certificateNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
