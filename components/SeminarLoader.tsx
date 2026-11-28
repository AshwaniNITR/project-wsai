"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SeminarLogo from "./SeminarLogo";

const TELEMETRY_STAGES = [
  "INITIALIZING 3D PIML NEURAL LATTICE",
  "CALIBRATING SYNAPTIC EM WEIGHTS",
  "SYNCING POLAR SMITH-CHART GRID",
  "READY — ECE NIT ROURKELA • 22–26 JAN 2027",
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function SeminarLoader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(2);
  const tiltRef = useRef({ rx: 0.36, ry: -0.35, targetRx: 0.36, targetRy: -0.35 });
  const rafAnimRef = useRef<number>(0);
  const rafTimerRef = useRef<number>(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(2);

  const clearTimers = () => {
    if (rafTimerRef.current) cancelAnimationFrame(rafTimerRef.current);
    if (rafAnimRef.current) cancelAnimationFrame(rafAnimRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      progressRef.current = 100;
      setProgress(100);
      hideTimerRef.current = setTimeout(() => setVisible(false), 180);
      return clearTimers;
    }

    const duration = 2200;
    const start = performance.now();

    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased =
        ratio < 0.5
          ? 4 * ratio * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 3) / 2;
      const pct = Math.round(2 + eased * 98);
      progressRef.current = pct;
      setProgress(pct);

      if (ratio < 1) {
        rafTimerRef.current = requestAnimationFrame(step);
      }
    };

    rafTimerRef.current = requestAnimationFrame(step);
    hideTimerRef.current = setTimeout(() => setVisible(false), duration + 260);

    return clearTimers;
  }, []);

  // Real-time 3D PIML Neural Surrogate Lattice Canvas (Copper-PCB & Signal Teal on Warm Alabaster)
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    const project = (
      x: number,
      y: number,
      z: number,
      rx: number,
      ry: number,
      cx: number,
      cy: number,
      scale: number
    ) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 4.2;
      const depth = fov / (fov + z2 + 1.55);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth,
      };
    };

    const layerConfigs = [
      { x: -1.0, count: 5, radius: 0.52, color: "#0f766e" },
      { x: -0.34, count: 7, radius: 0.74, color: "#14b8a6" },
      { x: 0.34, count: 6, radius: 0.64, color: "#d97706" },
      { x: 1.0, count: 4, radius: 0.38, color: "#c2410c" },
    ];

    const drawLoop = () => {
      time += 0.028;
      const pct = progressRef.current;

      tiltRef.current.rx += (tiltRef.current.targetRx - tiltRef.current.rx) * 0.1;
      tiltRef.current.targetRy += 0.011;
      tiltRef.current.ry += (tiltRef.current.targetRy - tiltRef.current.ry) * 0.12;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, Math.floor(rect.width));
      const h = Math.max(260, Math.floor(rect.height));

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const dissolve = smoothstep(86, 100, pct);
      const baseScale = Math.min(w, h) * 0.35 * (1 + dissolve * 0.42);
      const { rx, ry } = tiltRef.current;
      const fade = 1 - dissolve * 0.45;

      // Tilted Outer 3D Smith-Chart Orbital Rings
      const rings = [
        { rad: 1.42, tiltX: 0.92, tiltZ: 0.35 + time * 0.12, color: "rgba(194, 65, 12, 0.55)", lw: 1.6 },
        { rad: 1.28, tiltX: -0.76, tiltZ: -0.4 - time * 0.16, color: "rgba(15, 118, 110, 0.58)", lw: 1.6 },
        { rad: 1.56, tiltX: 0.25, tiltZ: 0.8 + time * 0.08, color: "rgba(217, 119, 6, 0.45)", lw: 1.15 },
      ];

      rings.forEach((ring, rIdx) => {
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = fade;
        ctx.lineWidth = ring.lw;
        ctx.setLineDash(rIdx === 2 ? [5, 7] : []);
        ctx.beginPath();
        for (let k = 0; k <= 52; k++) {
          const a = (k / 52) * Math.PI * 2;
          const ox = Math.cos(a) * ring.rad;
          const oz = Math.sin(a) * ring.rad;
          const yRot = oz * Math.sin(ring.tiltX);
          const zRot = oz * Math.cos(ring.tiltX);
          const xRot = ox * Math.cos(ring.tiltZ) - yRot * Math.sin(ring.tiltZ);
          const yFin = ox * Math.sin(ring.tiltZ) + yRot * Math.cos(ring.tiltZ);
          const p = project(xRot, yFin, zRot, rx * 0.55, ry * 0.45, cx, cy, baseScale);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Project the 4-layer 3D PIML Neural Surrogate Lattice
      const projectedLayers = layerConfigs.map((layer, li) =>
        Array.from({ length: layer.count }, (_, idx) => {
          const angle = (idx / layer.count) * Math.PI * 2 + time * 0.36 + li * 0.55;
          const py = Math.cos(angle) * layer.radius;
          const pz = Math.sin(angle) * layer.radius;
          return {
            ...project(layer.x, py, pz, rx, ry, cx, cy, baseScale),
            color: layer.color,
            li,
            idx,
          };
        })
      );

      // Forward-propagating wave pulse across layers 0 -> 1 -> 2 -> 3
      const wavePhase = (time * 1.45) % 3;
      const synRGB = ["15, 118, 110", "217, 119, 6", "194, 65, 12"];

      for (let li = 0; li < projectedLayers.length - 1; li++) {
        const dist = Math.abs(wavePhase - li);
        const layerBoost = dist < 0.85 ? (1 - dist / 0.85) * 0.48 : 0;

        for (const n1 of projectedLayers[li]) {
          for (const n2 of projectedLayers[li + 1]) {
            const pulse =
              (0.2 + layerBoost + 0.16 * (0.5 + 0.5 * Math.sin(time * 2.4 + n1.idx))) * fade;
            ctx.strokeStyle = `rgba(${synRGB[li]}, ${pulse.toFixed(2)})`;
            ctx.lineWidth = layerBoost > 0.2 ? 1.55 : 1.05;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();

            // Traveling glowing signal packets along active synaptic bridge
            if (dist < 0.8 && (n1.idx + n2.idx) % 4 === 0) {
              const tPacket = Math.max(0, Math.min(1, wavePhase - li + 0.5));
              const sx = n1.x + (n2.x - n1.x) * tPacket;
              const sy = n1.y + (n2.y - n1.y) * tPacket;
              ctx.fillStyle = li === 1 ? "#c2410c" : "#0f766e";
              ctx.globalAlpha = 0.82 * fade;
              ctx.beginPath();
              ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 1;
            }
          }
        }
      }

      // Subtle intra-layer ring connectors for clean 3D depth structure
      projectedLayers.forEach((layerNodes, li) => {
        ctx.strokeStyle =
          li < 2 ? "rgba(15, 118, 110, 0.28)" : "rgba(194, 65, 12, 0.28)";
        ctx.globalAlpha = fade;
        ctx.lineWidth = 1;
        ctx.beginPath();
        layerNodes.forEach((n, idx) =>
          idx === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y)
        );
        ctx.closePath();
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Back-to-front sorted 3D Neuron Spheres
      const allNodes = projectedLayers.flat().sort((a, b) => b.z - a.z);
      for (const n of allNodes) {
        ctx.globalAlpha = fade;
        ctx.fillStyle = n.color;
        ctx.strokeStyle = "#FFFDF9";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(4.8, 7.6 * n.depth), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      rafAnimRef.current = requestAnimationFrame(drawLoop);
    };

    drawLoop();
    return () => {
      if (rafAnimRef.current) cancelAnimationFrame(rafAnimRef.current);
    };
  }, [visible]);

  const handleSkip = () => {
    clearTimers();
    setVisible(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.targetRx = 0.36 + ny * 0.5;
    tiltRef.current.targetRy += nx * 0.04;
  };

  const stageIdx =
    progress < 32 ? 0 : progress < 65 ? 1 : progress < 92 ? 2 : 3;
  const isDissolving = progress >= 88;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="seminar-3d-neural-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F2] via-[#FFFDF9] to-[#F3ECE1] text-stone-900 overflow-hidden select-none px-4"
          aria-live="polite"
          aria-label="Loading ECE Seminar"
        >
          {/* Matching Copper-Bronze & Signal Teal Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-teal-500/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-[440px] h-[440px] rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-300/12 blur-3xl" />

          {/* Polar Smith-Chart Concentric Grid Expanding on Exit */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out"
            style={{
              transform: isDissolving ? "scale(1.45)" : "scale(1)",
              opacity: isDissolving ? 0.18 : 0.45,
            }}
          >
            <svg
              viewBox="0 0 600 600"
              className="w-[620px] h-[620px] max-w-[96vw] max-h-[96vw]"
              fill="none"
            >
              <circle
                cx="300"
                cy="300"
                r="135"
                stroke="#c2410c"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle
                cx="300"
                cy="300"
                r="205"
                stroke="#0f766e"
                strokeWidth="1.2"
                strokeDasharray="10 8"
              />
              <circle
                cx="300"
                cy="300"
                r="275"
                stroke="#d97706"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <line x1="300" y1="20" x2="300" y2="580" stroke="#0f766e" strokeWidth="0.8" opacity="0.45" />
              <line x1="20" y1="300" x2="580" y2="300" stroke="#c2410c" strokeWidth="0.8" opacity="0.45" />
            </svg>
          </div>

          {/* Center 3D PIML Neural Surrogate Lattice & Seminar Identity */}
          <div className="relative z-10 flex flex-col items-center max-w-lg w-full">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                className="w-full h-full pointer-events-none"
                aria-hidden="true"
              />

              <div className="absolute -bottom-1 p-1.5 rounded-full bg-[#FFFDF9] border-2 border-orange-300 shadow-lg">
                <SeminarLogo size={42} />
              </div>
            </div>

            <span className="mt-4 mb-2.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-teal-900 bg-teal-50/95 border border-teal-300/80 px-3.5 py-1 rounded-full shadow-sm">
              NIT Rourkela • Dept. of ECE
            </span>

            <h2 className="font-display text-lg sm:text-2xl font-black text-center tracking-tight bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
              AI/ML &amp; Quantum Technology for Antenna/RF Design
            </h2>

            {/* Single Clean Telemetry Progress Bar */}
            <div className="w-full max-w-sm mt-4">
              <div className="h-2.5 w-full rounded-full bg-[#ECE4D7] border border-orange-200/80 overflow-hidden p-0.5 shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-700 via-amber-500 to-teal-700 transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-2 gap-2">
                <span className="font-mono text-[10px] font-bold text-stone-600 tracking-wider truncate">
                  {TELEMETRY_STAGES[stageIdx]}
                </span>
                <span className="font-mono text-[11px] font-extrabold text-orange-700 shrink-0">
                  {progress}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-stone-500 hover:text-orange-700 transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
