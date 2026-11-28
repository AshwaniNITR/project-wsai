"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Radio, Atom, Cpu, RotateCw, Disc, Waves, Layers } from "lucide-react";

type DemoMode = "antenna" | "bloch" | "neural" | "dish" | "rydberg" | "mimo";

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

      // Ground polar reference rings
      const floorColors = ["rgba(15, 118, 110, 0.35)", "rgba(194, 65, 12, 0.28)"];
      [1.15, 0.85].forEach((rad, rIdx) => {
        ctx.strokeStyle = floorColors[rIdx];
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = project(Math.cos(a) * rad, 0.88, Math.sin(a) * rad, rx, ry, cx, cy, scale);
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
      } else if (mode === "neural") {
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
      } else if (mode === "dish") {
        // 3D Parabolic Reflector Dish & Radiating TE Wavefront
        const rings = 9;
        const segs = 26;
        const dishPts: { x: number; y: number; z: number }[][] = [];
        for (let i = 0; i <= rings; i++) {
          const rf = i / rings;
          const row: { x: number; y: number; z: number }[] = [];
          for (let j = 0; j <= segs; j++) {
            const ang = (j / segs) * Math.PI * 2;
            const px = rf * 1.05 * Math.cos(ang);
            const pz = rf * 1.05 * Math.sin(ang);
            const py = 0.56 - rf * rf * 0.58;
            row.push(project(px, py, pz, rx, ry, cx, cy, scale));
          }
          dishPts.push(row);
        }

        for (let i = 0; i < rings; i++) {
          for (let j = 0; j < segs; j++) {
            const a = dishPts[i][j];
            const b = dishPts[i + 1][j];
            const c = dishPts[i][j + 1];
            ctx.strokeStyle =
              i % 2 === 0 ? "rgba(194, 65, 12, 0.72)" : "rgba(15, 118, 110, 0.65)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(c.x, c.y);
            ctx.stroke();
          }
        }

        const feedPos = project(0, -0.45, 0, rx, ry, cx, cy, scale);
        [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].forEach((ang) => {
          const rim = project(1.0 * Math.cos(ang), -0.02, 1.0 * Math.sin(ang), rx, ry, cx, cy, scale);
          ctx.strokeStyle = "#1c1917";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(rim.x, rim.y);
          ctx.lineTo(feedPos.x, feedPos.y);
          ctx.stroke();
        });

        ctx.fillStyle = "#d97706";
        ctx.strokeStyle = "#1c1917";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(feedPos.x, feedPos.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Expanding TE wavefront rings
        for (let w = 0; w < 5; w++) {
          const phase = (t * 0.75 + w * 0.2) % 1;
          const yOff = -0.45 - phase * 0.85;
          const rad = 0.16 + phase * 0.82;
          const alpha = (1 - phase) * 0.88;
          ctx.strokeStyle =
            w % 2 === 0
              ? `rgba(15, 118, 110, ${alpha.toFixed(2)})`
              : `rgba(194, 65, 12, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let k = 0; k <= 36; k++) {
            const ang = (k / 36) * Math.PI * 2;
            const p = project(Math.cos(ang) * rad, yOff, Math.sin(ang) * rad, rx, ry, cx, cy, scale);
            if (k === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      } else if (mode === "rydberg") {
        // 3D Rydberg Atomic Vapor Cell + Crossing Probe/Coupling Lasers + Helical RF Wave
        const bw = 0.65;
        const bh = 0.36;
        const bd = 0.36;
        const corners = [
          [-bw, -bh, -bd],
          [bw, -bh, -bd],
          [bw, bh, -bd],
          [-bw, bh, -bd],
          [-bw, -bh, bd],
          [bw, -bh, bd],
          [bw, bh, bd],
          [-bw, bh, bd],
        ].map(([x, y, z]) => project(x, y, z, rx, ry, cx, cy, scale));

        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        ctx.strokeStyle = "rgba(15, 118, 110, 0.78)";
        ctx.lineWidth = 2;
        edges.forEach(([i, j]) => {
          ctx.beginPath();
          ctx.moveTo(corners[i].x, corners[i].y);
          ctx.lineTo(corners[j].x, corners[j].y);
          ctx.stroke();
        });

        // Probe & Coupling Counter-propagating Laser Beams
        const beamL = project(-1.25, 0, 0, rx, ry, cx, cy, scale);
        const beamR = project(1.25, 0, 0, rx, ry, cx, cy, scale);
        ctx.strokeStyle = "rgba(194, 65, 12, 0.85)";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(beamL.x, beamL.y);
        ctx.lineTo(beamR.x, beamR.y);
        ctx.stroke();

        const coupT = project(0, -1.05, 0, rx, ry, cx, cy, scale);
        const coupB = project(0, 0.88, 0, rx, ry, cx, cy, scale);
        ctx.strokeStyle = "rgba(20, 184, 166, 0.82)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(coupT.x, coupT.y);
        ctx.lineTo(coupB.x, coupB.y);
        ctx.stroke();

        // Rydberg Electron Orbital Rings around atomic cloud
        const center = project(0, 0, 0, rx, ry, cx, cy, scale);
        [0.18, 0.28].forEach((orbR, idx) => {
          ctx.strokeStyle = idx === 0 ? "#d97706" : "#0f766e";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let k = 0; k <= 36; k++) {
            const a = (k / 36) * Math.PI * 2;
            const pt =
              idx === 0
                ? project(Math.cos(a) * orbR, Math.sin(a) * orbR * 0.5, Math.sin(a) * orbR * 0.85, rx, ry, cx, cy, scale)
                : project(Math.cos(a) * orbR, Math.sin(a) * orbR * 0.85, -Math.sin(a) * orbR * 0.5, rx, ry, cx, cy, scale);
            if (k === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        });
        ctx.fillStyle = "#c2410c";
        ctx.beginPath();
        ctx.arc(center.x, center.y, 7, 0, Math.PI * 2);
        ctx.fill();

        // Incoming 3D Helical RF Wave along Z-axis
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k <= 44; k++) {
          const u = k / 44;
          const pz = -1.25 + u * 2.5;
          const amp = 0.24 * Math.sin(u * Math.PI * 5 - t * 3.5);
          const ampy = 0.24 * Math.cos(u * Math.PI * 5 - t * 3.5);
          const wp = project(amp, ampy, pz, rx, ry, cx, cy, scale);
          if (k === 0) ctx.moveTo(wp.x, wp.y);
          else ctx.lineTo(wp.x, wp.y);
        }
        ctx.stroke();
      } else {
        // 3D 2x2 MIMO Patch Antenna Array & Orthogonal E/H Waves
        const drawQuad = (pts: [number, number, number][], fill: string, stroke: string, lw = 1.8) => {
          const proj = pts.map(([x, y, z]) => project(x, y, z, rx, ry, cx, cy, scale));
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.beginPath();
          proj.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        };

        // Dielectric Substrate Slab
        drawQuad(
          [[-1.05, 0.35, -0.85], [1.05, 0.35, -0.85], [1.05, 0.35, 0.85], [-1.05, 0.35, 0.85]],
          "rgba(15, 118, 110, 0.22)",
          "rgba(15, 118, 110, 0.85)",
          2
        );

        // 2x2 Copper Microstrip Patches + Quarter-Wave Feeds
        [
          [-0.48, -0.38],
          [0.48, -0.38],
          [-0.48, 0.38],
          [0.48, 0.38],
        ].forEach(([px, pz], idx) => {
          drawQuad(
            [
              [px - 0.25, 0.31, pz - 0.2],
              [px + 0.25, 0.31, pz - 0.2],
              [px + 0.25, 0.31, pz + 0.2],
              [px - 0.25, 0.31, pz + 0.2],
            ],
            idx % 2 === 0 ? "rgba(194, 65, 12, 0.72)" : "rgba(217, 119, 6, 0.68)",
            "#1c1917",
            1.6
          );
          const feedA = project(px, 0.31, pz + (pz > 0 ? 0.2 : -0.2), rx, ry, cx, cy, scale);
          const feedB = project(0, 0.31, 0, rx, ry, cx, cy, scale);
          ctx.strokeStyle = "#d97706";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(feedA.x, feedA.y);
          ctx.lineTo(feedB.x, feedB.y);
          ctx.stroke();
        });

        // Orthogonal E-plane (Copper) & H-plane (Teal) Propagating Waves
        for (let plane = 0; plane < 2; plane++) {
          ctx.strokeStyle = plane === 0 ? "#c2410c" : "#0f766e";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 32; i++) {
            const u = i / 32;
            const y = 0.26 - u * 1.25;
            const amp = Math.sin(u * 6.5 - t * 3.8) * 0.42 * (0.35 + 0.65 * u);
            const pt =
              plane === 0
                ? project(amp, y, 0, rx, ry, cx, cy, scale)
                : project(0, y, amp, rx, ry, cx, cy, scale);
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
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

  const equationMap: Record<DemoMode, string> = {
    antenna: "r(θ,φ) = |sin θ|¹·³⁵",
    bloch: "|ψ⟩ = cos(θ/2)|0⟩ + eⁱᵠsin(θ/2)|1⟩",
    neural: "PINN(Geometry) → S₁₁, Gain",
    dish: "G = (πD / λ)² · ηₐ",
    rydberg: "Ω_RF = μ_d · E / ħ",
    mimo: "[S]₂₁ Coupling < −25 dB",
  };

  const tabs: {
    id: DemoMode;
    plate: string;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    activeGrad: string;
    iconBg: string;
  }[] = [
    {
      id: "antenna",
      plate: "Model 01",
      label: "3D Antenna Pattern",
      subtitle: "Phased-array far-field lobe mesh",
      icon: Radio,
      activeGrad: "from-orange-700 via-amber-600 to-orange-600",
      iconBg: "bg-orange-100 text-orange-700",
    },
    {
      id: "bloch",
      plate: "Model 02",
      label: "3D Quantum Bloch Sphere",
      subtitle: "Qiskit qubit state |ψ⟩ precession",
      icon: Atom,
      activeGrad: "from-teal-800 via-teal-700 to-emerald-600",
      iconBg: "bg-teal-100 text-teal-800",
    },
    {
      id: "neural",
      plate: "Model 03",
      label: "3D PIML Neural Lattice",
      subtitle: "Physics-informed ML EM surrogate",
      icon: Cpu,
      activeGrad: "from-stone-900 via-orange-900 to-teal-900",
      iconBg: "bg-amber-100 text-amber-800",
    },
    {
      id: "dish",
      plate: "Model 04",
      label: "3D Parabolic Reflector",
      subtitle: "High-gain reflector dish & TE wavefront",
      icon: Disc,
      activeGrad: "from-amber-700 via-orange-700 to-stone-800",
      iconBg: "bg-orange-100 text-amber-800",
    },
    {
      id: "rydberg",
      plate: "Model 05",
      label: "3D Rydberg RF Receiver",
      subtitle: "Atomic vapor cell & EIT laser sensor",
      icon: Waves,
      activeGrad: "from-teal-900 via-cyan-800 to-amber-700",
      iconBg: "bg-teal-100 text-teal-700",
    },
    {
      id: "mimo",
      plate: "Model 06",
      label: "3D 2×2 MIMO Patch PCB",
      subtitle: "Microstrip array & E/H field waves",
      icon: Layers,
      activeGrad: "from-orange-800 via-stone-800 to-teal-800",
      iconBg: "bg-stone-200 text-stone-800",
    },
  ];

  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-flex items-center gap-2 font-mono px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-orange-300 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <RotateCw className="w-3.5 h-3.5 animate-spin text-teal-700" style={{ animationDuration: "8s" }} />
            Interactive 3D Seminar Visualizer • 6 Models
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
            Explore 3D EM, Quantum &amp; AI Models
          </h2>
          <p className="mt-2.5 text-stone-700 text-sm sm:text-base max-w-2xl mx-auto">
            Drag to rotate in 3D space and switch across 6 core computational models covered in the 5-day seminar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#FFFDF9]/95 backdrop-blur-xl rounded-3xl border-2 border-orange-200/80 shadow-2xl p-4 sm:p-5 relative overflow-hidden flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600 animate-pulse" />
                <span className="font-mono text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Live 3D Projection • Drag to Orbit
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                {equationMap[mode]}
              </span>
            </div>

            <div className="relative flex-1 w-full min-h-[300px] sm:min-h-[360px] rounded-2xl bg-gradient-to-br from-[#FAF7F2] via-[#FFFDF9] to-teal-50/40 border border-stone-200/80 overflow-hidden cursor-grab active:cursor-grabbing">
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

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 content-stretch">
            {tabs.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMode(tab.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col justify-between gap-2.5 ${
                    active
                      ? `bg-gradient-to-br ${tab.activeGrad} text-white border-amber-300/60 shadow-xl scale-[1.02]`
                      : "bg-[#FFFDF9]/95 backdrop-blur-md text-stone-800 border-orange-200/75 shadow-md hover:shadow-lg hover:border-teal-500"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        active ? "bg-white/20 text-white" : tab.iconBg
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                        active
                          ? "bg-white/20 text-amber-100"
                          : "bg-stone-100 text-stone-500 border border-stone-200"
                      }`}
                    >
                      {tab.plate}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base leading-snug">{tab.label}</h3>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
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
