"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Radio, Atom, Cpu, RotateCw } from "lucide-react";

type DemoMode = "antenna" | "bloch" | "neural";

export default function QuantumRF3DShowcase() {
  const [mode, setMode] = useState<DemoMode>("antenna");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ rx: 0.42, ry: 0.6, dragging: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let t = 0;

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
      const depth = fov / (fov + z2 + 1.5);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth,
      };
    };

    const render = () => {
      t += 0.025;
      if (!rotRef.current.dragging) {
        rotRef.current.ry += 0.008;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.max(280, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.42;
      const { rx, ry } = rotRef.current;

      const floorColors = ["rgba(15, 118, 110, 0.35)", "rgba(194, 65, 12, 0.28)"];
      [1.15, 0.85].forEach((rad, rIdx) => {
        ctx.strokeStyle = floorColors[rIdx];
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = project(Math.cos(a) * rad, 0.85, Math.sin(a) * rad, rx, ry, cx, cy, scale);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      });

      if (mode === "antenna") {
        const thetaSteps = 18;
        const phiSteps = 26;
        const pts: { x: number; y: number; z: number; rNorm: number }[][] = [];

        for (let i = 0; i <= thetaSteps; i++) {
          const theta = (i / thetaSteps) * Math.PI;
          const row: { x: number; y: number; z: number; rNorm: number }[] = [];
          for (let j = 0; j <= phiSteps; j++) {
            const phi = (j / phiSteps) * Math.PI * 2;
            const beamMod = 0.72 + 0.28 * Math.cos(2 * phi + Math.sin(t) * 0.4);
            const r = Math.pow(Math.abs(Math.sin(theta)), 1.35) * beamMod * 1.1;
            const px = r * Math.sin(theta) * Math.cos(phi);
            const py = r * Math.cos(theta);
            const pz = r * Math.sin(theta) * Math.sin(phi);
            const proj = project(px, py, pz, rx, ry, cx, cy, scale);
            row.push({ x: proj.x, y: proj.y, z: proj.z, rNorm: r });
          }
          pts.push(row);
        }

        // Copper -> Gold -> Signal Teal gain color ramp
        for (let i = 0; i < thetaSteps; i++) {
          for (let j = 0; j < phiSteps; j++) {
            const p1 = pts[i][j];
            const p2 = pts[i + 1][j];
            const p3 = pts[i][j + 1];
            const alpha = Math.max(0.22, Math.min(0.92, 0.56 - p1.z * 0.22));
            const color =
              p1.rNorm > 0.82
                ? `rgba(194, 65, 12, ${alpha.toFixed(2)})`
                : p1.rNorm > 0.55
                ? `rgba(217, 119, 6, ${alpha.toFixed(2)})`
                : `rgba(15, 118, 110, ${alpha.toFixed(2)})`;
            ctx.strokeStyle = color;
            ctx.lineWidth = p1.rNorm > 0.8 ? 1.7 : 1.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.stroke();
          }
        }

        const patch = [
          project(-0.24, 0.05, -0.24, rx, ry, cx, cy, scale),
          project(0.24, 0.05, -0.24, rx, ry, cx, cy, scale),
          project(0.24, 0.05, 0.24, rx, ry, cx, cy, scale),
          project(-0.24, 0.05, 0.24, rx, ry, cx, cy, scale),
        ];
        ctx.fillStyle = "rgba(28, 25, 23, 0.88)";
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        patch.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (mode === "bloch") {
        const r = 0.92;
        const meridianColors = [
          "rgba(15, 118, 110, 0.5)",
          "rgba(194, 65, 12, 0.45)",
          "rgba(217, 119, 6, 0.45)",
          "rgba(20, 184, 166, 0.45)",
          "rgba(234, 88, 12, 0.45)",
          "rgba(28, 25, 23, 0.35)",
        ];
        for (let k = 0; k < 6; k++) {
          const phi = (k / 6) * Math.PI;
          ctx.strokeStyle = meridianColors[k];
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const theta = (i / 48) * Math.PI * 2;
            const p = project(
              r * Math.sin(theta) * Math.cos(phi),
              r * Math.cos(theta),
              r * Math.sin(theta) * Math.sin(phi),
              rx,
              ry,
              cx,
              cy,
              scale
            );
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }

        ctx.strokeStyle = "rgba(194, 65, 12, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = project(r * Math.cos(a), 0, r * Math.sin(a), rx, ry, cx, cy, scale);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        const top = project(0, -r * 1.15, 0, rx, ry, cx, cy, scale);
        const bot = project(0, r * 1.15, 0, rx, ry, cx, cy, scale);
        ctx.strokeStyle = "rgba(28, 25, 23, 0.55)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.lineTo(bot.x, bot.y);
        ctx.stroke();
        ctx.setLineDash([]);

        const thetaS = 0.72 + Math.sin(t * 0.7) * 0.35;
        const phiS = t * 1.4;
        const origin = project(0, 0, 0, rx, ry, cx, cy, scale);
        const tip = project(
          r * Math.sin(thetaS) * Math.cos(phiS),
          -r * Math.cos(thetaS),
          r * Math.sin(thetaS) * Math.sin(phiS),
          rx,
          ry,
          cx,
          cy,
          scale
        );
        ctx.strokeStyle = "#c2410c";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();

        ctx.fillStyle = "#14b8a6";
        ctx.strokeStyle = "#1c1917";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1c1917";
        ctx.font = "bold 13px monospace";
        ctx.fillText("|0⟩", top.x - 10, top.y - 6);
        ctx.fillText("|1⟩", bot.x - 10, bot.y + 16);
        ctx.fillStyle = "#c2410c";
        ctx.fillText("|ψ⟩", tip.x + 10, tip.y - 4);
      } else {
        const layerConfigs = [
          { x: -0.95, count: 5, radius: 0.55, color: "#0f766e" },
          { x: -0.32, count: 6, radius: 0.72, color: "#14b8a6" },
          { x: 0.32, count: 5, radius: 0.58, color: "#d97706" },
          { x: 0.95, count: 3, radius: 0.36, color: "#c2410c" },
        ];

        const projectedLayers = layerConfigs.map((layer, li) =>
          Array.from({ length: layer.count }, (_, idx) => {
            const angle = (idx / layer.count) * Math.PI * 2 + t * 0.35 + li * 0.5;
            const py = Math.cos(angle) * layer.radius;
            const pz = Math.sin(angle) * layer.radius;
            return {
              ...project(layer.x, py, pz, rx, ry, cx, cy, scale),
              color: layer.color,
            };
          })
        );

        const synColors = ["15, 118, 110", "217, 119, 6", "194, 65, 12"];
        for (let li = 0; li < projectedLayers.length - 1; li++) {
          for (const n1 of projectedLayers[li]) {
            for (const n2 of projectedLayers[li + 1]) {
              const pulse = 0.24 + 0.34 * (0.5 + 0.5 * Math.sin(t * 2 + n1.x * 0.02));
              ctx.strokeStyle = `rgba(${synColors[li]}, ${pulse.toFixed(2)})`;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(n1.x, n1.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.stroke();
            }
          }
        }

        const allNodes = projectedLayers.flat().sort((a, b) => b.z - a.z);
        for (const n of allNodes) {
          ctx.fillStyle = n.color;
          ctx.strokeStyle = "#FFFDF9";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(n.x, n.y, Math.max(5.5, 8.5 * n.depth), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.ry += dx * 0.01;
    rotRef.current.rx = Math.max(-1.2, Math.min(1.2, rotRef.current.rx + dy * 0.01));
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    rotRef.current.dragging = false;
  };

  const tabs: {
    id: DemoMode;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    activeGrad: string;
    iconBg: string;
  }[] = [
    {
      id: "antenna",
      label: "3D Antenna Pattern",
      subtitle: "Phased-array far-field radiation lobe mesh",
      icon: Radio,
      activeGrad: "from-orange-700 via-amber-600 to-orange-600",
      iconBg: "bg-orange-100 text-orange-700",
    },
    {
      id: "bloch",
      label: "3D Quantum Bloch Sphere",
      subtitle: "Qiskit qubit state |ψ⟩ precession",
      icon: Atom,
      activeGrad: "from-teal-800 via-teal-700 to-emerald-600",
      iconBg: "bg-teal-100 text-teal-800",
    },
    {
      id: "neural",
      label: "3D PIML Neural Lattice",
      subtitle: "Physics-informed ML surrogate EM network",
      icon: Cpu,
      activeGrad: "from-stone-900 via-orange-900 to-teal-900",
      iconBg: "bg-amber-100 text-amber-800",
    },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 font-mono px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-orange-300 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <RotateCw className="w-3.5 h-3.5 animate-spin text-teal-700" style={{ animationDuration: "8s" }} />
            Interactive 3D Seminar Visualizer
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
            Explore 3D EM, Quantum &amp; AI Models
          </h2>
          <p className="mt-3 text-stone-700 text-sm sm:text-base max-w-2xl mx-auto">
            Drag to rotate in 3D space and switch between the core computational pillars covered in the 5-day seminar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 bg-[#FFFDF9]/90 backdrop-blur-xl rounded-3xl border-2 border-orange-200/80 shadow-2xl p-4 sm:p-6 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600 animate-pulse" />
                <span className="font-mono text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Live 3D Projection • Drag to Orbit
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                {mode === "antenna"
                  ? "r(θ,φ) = |sin θ|¹·³⁵"
                  : mode === "bloch"
                  ? "|ψ⟩ = cos(θ/2)|0⟩ + eⁱᵠsin(θ/2)|1⟩"
                  : "PINN(Geometry) → S₁₁, Gain"}
              </span>
            </div>

            <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl bg-gradient-to-br from-[#FAF7F2] via-[#FFFDF9] to-teal-50/40 border border-stone-200/80 overflow-hidden cursor-grab active:cursor-grabbing">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="w-full h-full touch-none"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {tabs.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMode(tab.id)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex items-start gap-4 ${
                    active
                      ? `bg-gradient-to-r ${tab.activeGrad} text-white border-white/40 shadow-xl scale-[1.02]`
                      : "bg-[#FFFDF9]/90 backdrop-blur-md text-stone-800 border-orange-200/75 shadow-md hover:shadow-lg hover:border-teal-500"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl shrink-0 ${
                      active ? "bg-white/20 text-white" : tab.iconBg
                    }`}
                  >
                    <tab.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">{tab.label}</h3>
                    <p
                      className={`text-xs sm:text-sm mt-1 ${
                        active ? "text-white/90" : "text-stone-600"
                      }`}
                    >
                      {tab.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
