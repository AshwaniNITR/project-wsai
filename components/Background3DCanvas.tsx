"use client";

import React, { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
}

function rotatePoint(p: Point3D, rx: number, ry: number, rz: number): Point3D {
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y1 = p.y * cx - p.z * sx;
  const z1 = p.y * sx + p.z * cx;

  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x2 = p.x * cy + z1 * sy;
  const z2 = -p.x * sy + z1 * cy;

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;

  return { x: x3, y: y3, z: z2 };
}

function project3D(
  p: Point3D,
  centerX: number,
  centerY: number,
  size: number
): ProjectedPoint {
  const fov = 4.2;
  const depth = fov / (fov + p.z + 1.9);
  return {
    x: centerX + p.x * size * depth,
    y: centerY + p.y * size * depth,
    z: p.z,
    scale: depth,
  };
}

export default function Background3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let t = 0;

    const COPPER = "#c2410c";
    const COPPER_SOFT = "rgba(194, 65, 12, 0.14)";
    const GOLD = "#d97706";
    const TEAL = "#0f766e";
    const TEAL_SOFT = "rgba(15, 118, 110, 0.14)";
    const MINT = "#14b8a6";
    const CHARCOAL = "#1c1917";

    const polarPackets = Array.from({ length: 12 }, (_, i) => ({
      radiusFrac: 0.15 + (i % 5) * 0.14,
      speed: (i % 2 === 0 ? 1 : -1) * (0.42 + (i % 4) * 0.18),
      offset: i * 0.9,
      color: [COPPER, TEAL, GOLD, MINT, "#ea580c"][i % 5],
    }));

    const radialPulses = Array.from({ length: 10 }, (_, i) => ({
      angle: (i / 10) * Math.PI * 2,
      speed: 0.32 + (i % 3) * 0.15,
      offset: i * 0.25,
      color: [TEAL, COPPER, GOLD, MINT][i % 4],
    }));

    const drawAmbientHalo = (cx: number, cy: number, radius: number, tint: string) => {
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
      grad.addColorStop(0, tint);
      grad.addColorStop(1, "rgba(250, 247, 242, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw3DParabolicAntenna = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.1, COPPER_SOFT);
      const rx = 0.42 + Math.sin(time * 0.5) * 0.14;
      const ry = -0.5 + Math.sin(time * 0.7) * 0.35;
      const rz = -0.18;

      const rings = 7;
      const segs = 20;
      const dishPts: ProjectedPoint[][] = [];

      for (let i = 0; i <= rings; i++) {
        const rFrac = i / rings;
        const row: ProjectedPoint[] = [];
        for (let j = 0; j <= segs; j++) {
          const ang = (j / segs) * Math.PI * 2;
          const x = rFrac * 0.95 * Math.cos(ang);
          const z = rFrac * 0.95 * Math.sin(ang);
          const y = 0.45 - rFrac * rFrac * 0.48;
          row.push(project3D(rotatePoint({ x, y, z }, rx, ry, rz), cx, cy, size));
        }
        dishPts.push(row);
      }

      for (let i = 0; i < rings; i++) {
        for (let j = 0; j < segs; j++) {
          const a = dishPts[i][j];
          const b = dishPts[i + 1][j];
          const c = dishPts[i][j + 1];
          ctx.strokeStyle =
            i % 2 === 0 ? "rgba(194, 65, 12, 0.48)" : "rgba(15, 118, 110, 0.44)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }
      }

      const feedPos = project3D(rotatePoint({ x: 0, y: -0.35, z: 0 }, rx, ry, rz), cx, cy, size);
      [0, 2.09, 4.18].forEach((ang) => {
        const rim = project3D(
          rotatePoint(
            { x: 0.92 * Math.cos(ang), y: -0.03, z: 0.92 * Math.sin(ang) },
            rx,
            ry,
            rz
          ),
          cx,
          cy,
          size
        );
        ctx.strokeStyle = "rgba(28, 25, 23, 0.55)";
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(rim.x, rim.y);
        ctx.lineTo(feedPos.x, feedPos.y);
        ctx.stroke();
      });

      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(feedPos.x, feedPos.y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      for (let w = 0; w < 4; w++) {
        const phase = (time * 0.95 + w * 0.25) % 1;
        const yOff = -0.35 - phase * 0.92;
        const ringRad = 0.18 + phase * 0.65;
        const alpha = (1 - phase) * 0.68;
        ctx.strokeStyle =
          w % 2 === 0
            ? `rgba(15, 118, 110, ${alpha.toFixed(2)})`
            : `rgba(194, 65, 12, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        for (let k = 0; k <= 24; k++) {
          const ang = (k / 24) * Math.PI * 2;
          const p = project3D(
            rotatePoint(
              { x: Math.cos(ang) * ringRad, y: yOff, z: Math.sin(ang) * ringRad },
              rx,
              ry,
              rz
            ),
            cx,
            cy,
            size
          );
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    };

    const draw3DNeuralNet = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.1, TEAL_SOFT);
      const rx = 0.26 + Math.sin(time * 0.45) * 0.1;
      const ry = -0.45 + Math.sin(time * 0.55) * 0.22;
      const rz = 0.08;

      const layers = [
        { x: -0.95, count: 4, rad: 0.55, color: TEAL },
        { x: -0.32, count: 5, rad: 0.7, color: COPPER },
        { x: 0.32, count: 5, rad: 0.65, color: MINT },
        { x: 0.95, count: 3, rad: 0.38, color: GOLD },
      ];

      const projLayers = layers.map((layer, li) =>
        Array.from({ length: layer.count }, (_, idx) => {
          const ang = (idx / layer.count) * Math.PI * 2 + time * 0.45 + li * 0.6;
          const p3 = rotatePoint(
            { x: layer.x, y: Math.cos(ang) * layer.rad, z: Math.sin(ang) * layer.rad },
            rx,
            ry,
            rz
          );
          return { ...project3D(p3, cx, cy, size), color: layer.color };
        })
      );

      const pulseLayer = (time * 1.4) % 3;
      for (let li = 0; li < projLayers.length - 1; li++) {
        const isActiveLayer = Math.abs(pulseLayer - li) < 0.7;
        for (const n1 of projLayers[li]) {
          for (const n2 of projLayers[li + 1]) {
            ctx.strokeStyle = isActiveLayer
              ? "rgba(194, 65, 12, 0.42)"
              : "rgba(15, 118, 110, 0.24)";
            ctx.lineWidth = isActiveLayer ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      projLayers.flat().forEach((n) => {
        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.86;
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(3.5, 5.2 * n.scale), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const draw3DPatchAntennaPCB = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.1, COPPER_SOFT);
      const rx = 0.62;
      const ry = time * 0.48;
      const rz = -0.15;

      const drawQuad = (pts: Point3D[], fill: string, stroke: string, lw = 1.5) => {
        const proj = pts.map((p) => project3D(rotatePoint(p, rx, ry, rz), cx, cy, size));
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.beginPath();
        proj.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };

      drawQuad(
        [
          { x: -0.95, y: 0.25, z: -0.75 },
          { x: 0.95, y: 0.25, z: -0.75 },
          { x: 0.95, y: 0.25, z: 0.75 },
          { x: -0.95, y: 0.25, z: 0.75 },
        ],
        "rgba(15, 118, 110, 0.18)",
        "rgba(15, 118, 110, 0.68)",
        1.7
      );

      const patchOffsets = [
        [-0.45, -0.35],
        [0.45, -0.35],
        [-0.45, 0.35],
        [0.45, 0.35],
      ];
      patchOffsets.forEach(([px, pz], idx) => {
        drawQuad(
          [
            { x: px - 0.22, y: 0.22, z: pz - 0.18 },
            { x: px + 0.22, y: 0.22, z: pz - 0.18 },
            { x: px + 0.22, y: 0.22, z: pz + 0.18 },
            { x: px - 0.22, y: 0.22, z: pz + 0.18 },
          ],
          idx % 2 === 0 ? "rgba(194, 65, 12, 0.52)" : "rgba(217, 119, 6, 0.48)",
          "rgba(194, 65, 12, 0.84)",
          1.5
        );
      });

      for (let mode = 0; mode < 2; mode++) {
        ctx.strokeStyle =
          mode === 0 ? "rgba(15, 118, 110, 0.74)" : "rgba(194, 65, 12, 0.70)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 26; i++) {
          const u = i / 26;
          const y = 0.2 - u * 1.12;
          const amp = Math.sin(u * 6 - time * 3.8) * 0.38 * (0.4 + 0.6 * u);
          const pt = mode === 0 ? { x: amp, y, z: 0 } : { x: 0, y, z: amp };
          const p = project3D(rotatePoint(pt, rx, ry, rz), cx, cy, size);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    };

    const draw3DQiskitEdgeChip = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.1, TEAL_SOFT);
      const rx = 0.46 + Math.sin(time * 0.4) * 0.12;
      const ry = -0.52 + Math.sin(time * 0.52) * 0.26;
      const rz = 0.12;

      const railYs = [-0.55, -0.25, 0.05];
      railYs.forEach((ryPos, rIdx) => {
        const pStart = project3D(rotatePoint({ x: -1.0, y: ryPos, z: 0 }, rx, ry, rz), cx, cy, size);
        const pEnd = project3D(rotatePoint({ x: 1.0, y: ryPos, z: 0 }, rx, ry, rz), cx, cy, size);

        ctx.strokeStyle =
          rIdx === 0
            ? "rgba(15, 118, 110, 0.68)"
            : rIdx === 1
            ? "rgba(217, 119, 6, 0.68)"
            : "rgba(194, 65, 12, 0.68)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.stroke();

        const qx = -1.0 + ((time * 1.15 + rIdx * 0.55) % 2.0);
        const qp = project3D(rotatePoint({ x: qx, y: ryPos, z: 0 }, rx, ry, rz), cx, cy, size);
        ctx.fillStyle = rIdx === 0 ? TEAL : rIdx === 1 ? GOLD : COPPER;
        ctx.beginPath();
        ctx.arc(qp.x, qp.y, 4.4, 0, Math.PI * 2);
        ctx.fill();
      });

      const gates = [
        { x: -0.5, y: -0.55, w: 0.18, h: 0.18, color: "rgba(15, 118, 110, 0.34)", stroke: TEAL },
        { x: 0.0, y: -0.25, w: 0.2, h: 0.18, color: "rgba(217, 119, 6, 0.34)", stroke: GOLD },
        { x: 0.52, y: 0.05, w: 0.18, h: 0.18, color: "rgba(194, 65, 12, 0.34)", stroke: COPPER },
      ];
      gates.forEach((g) => {
        const corners = [
          { x: g.x - g.w, y: g.y - g.h, z: 0.06 },
          { x: g.x + g.w, y: g.y - g.h, z: 0.06 },
          { x: g.x + g.w, y: g.y + g.h, z: 0.06 },
          { x: g.x - g.w, y: g.y + g.h, z: 0.06 },
        ].map((p) => project3D(rotatePoint(p, rx, ry, rz), cx, cy, size));
        ctx.fillStyle = g.color;
        ctx.strokeStyle = g.stroke;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        corners.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      const cTop = project3D(rotatePoint({ x: -0.5, y: -0.55, z: 0 }, rx, ry, rz), cx, cy, size);
      const cMid = project3D(rotatePoint({ x: -0.5, y: -0.25, z: 0 }, rx, ry, rz), cx, cy, size);
      ctx.strokeStyle = CHARCOAL;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cTop.x, cTop.y);
      ctx.lineTo(cMid.x, cMid.y);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const board = [
        { x: -0.85, y: 0.45, z: -0.45 },
        { x: 0.85, y: 0.45, z: -0.45 },
        { x: 0.85, y: 0.45, z: 0.45 },
        { x: -0.85, y: 0.45, z: 0.45 },
      ].map((p) => project3D(rotatePoint(p, rx, ry, rz), cx, cy, size));
      ctx.fillStyle = "rgba(28, 25, 23, 0.14)";
      ctx.strokeStyle = "rgba(15, 118, 110, 0.68)";
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      board.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const draw3DBlochSphere = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.05, TEAL_SOFT);
      const rx = 0.44;
      const ry = time * 0.42;
      const rz = 0.1;
      const r = 0.76;

      // Meridian longitude loops
      for (let k = 0; k < 4; k++) {
        const phi = (k / 4) * Math.PI;
        ctx.strokeStyle = k % 2 === 0 ? "rgba(15, 118, 110, 0.40)" : "rgba(194, 65, 12, 0.34)";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const theta = (i / 32) * Math.PI * 2;
          const p = project3D(
            rotatePoint(
              { x: r * Math.sin(theta) * Math.cos(phi), y: r * Math.cos(theta), z: r * Math.sin(theta) * Math.sin(phi) },
              rx,
              ry,
              rz
            ),
            cx,
            cy,
            size
          );
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // Equatorial Copper ring + Z-axis
      ctx.strokeStyle = "rgba(194, 65, 12, 0.58)";
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const p = project3D(rotatePoint({ x: Math.cos(a) * r, y: 0, z: Math.sin(a) * r }, rx, ry, rz), cx, cy, size);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      const zTop = project3D(rotatePoint({ x: 0, y: -r * 1.15, z: 0 }, rx, ry, rz), cx, cy, size);
      const zBot = project3D(rotatePoint({ x: 0, y: r * 1.15, z: 0 }, rx, ry, rz), cx, cy, size);
      ctx.strokeStyle = "rgba(28, 25, 23, 0.4)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(zTop.x, zTop.y);
      ctx.lineTo(zBot.x, zBot.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Precessing |psi> Bloch Vector
      const origin = project3D(rotatePoint({ x: 0, y: 0, z: 0 }, rx, ry, rz), cx, cy, size);
      const thS = 0.72 + Math.sin(time * 0.75) * 0.3;
      const phS = time * 1.35;
      const tip = project3D(
        rotatePoint(
          { x: r * Math.sin(thS) * Math.cos(phS), y: -r * Math.cos(thS), z: r * Math.sin(thS) * Math.sin(phS) },
          rx,
          ry,
          rz
        ),
        cx,
        cy,
        size
      );
      ctx.strokeStyle = COPPER;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.stroke();

      ctx.fillStyle = MINT;
      ctx.strokeStyle = CHARCOAL;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };

    const draw3DRydbergHelix = (cx: number, cy: number, size: number, time: number) => {
      drawAmbientHalo(cx, cy, size * 1.05, COPPER_SOFT);
      const rx = 0.56;
      const ry = -0.4 + Math.sin(time * 0.45) * 0.28;
      const rz = 0.18;

      // Split-ring metamaterial frame
      [0.8, 0.52].forEach((rad, rIdx) => {
        ctx.strokeStyle = rIdx === 0 ? "rgba(194, 65, 12, 0.62)" : "rgba(15, 118, 110, 0.64)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        const gapAngle = rIdx === 0 ? 0.35 : Math.PI + 0.35;
        for (let i = 0; i <= 30; i++) {
          const a = gapAngle + (i / 30) * (Math.PI * 2 - 0.7);
          const p = project3D(rotatePoint({ x: Math.cos(a) * rad, y: 0, z: Math.sin(a) * rad }, rx, ry, rz), cx, cy, size);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      });

      // Vertical helical RF wave passing through split ring
      ctx.strokeStyle = "rgba(217, 119, 6, 0.72)";
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      for (let k = 0; k <= 36; k++) {
        const u = k / 36;
        const py = -0.82 + u * 1.64;
        const a = u * Math.PI * 4 - time * 2.8;
        const p = project3D(rotatePoint({ x: Math.cos(a) * 0.24, y: py, z: Math.sin(a) * 0.24 }, rx, ry, rz), cx, cy, size);
        if (k === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      // Resonant focal photon dot at center
      const focusPt = project3D(rotatePoint({ x: 0, y: 0, z: 0 }, rx, ry, rz), cx, cy, size);
      ctx.fillStyle = TEAL;
      ctx.beginPath();
      ctx.arc(focusPt.x, focusPt.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const render = () => {
      if (!prefersReducedMotion) {
        t += 0.017;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(cx, cy);

      for (const pkt of polarPackets) {
        const r = maxR * pkt.radiusFrac;
        const ang = t * pkt.speed + pkt.offset;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;

        ctx.strokeStyle = pkt.color;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, ang - (pkt.speed > 0 ? 0.22 : -0.22), ang, pkt.speed < 0);
        ctx.stroke();

        ctx.fillStyle = pkt.color;
        ctx.globalAlpha = 0.74;
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const rp of radialPulses) {
        const prog = (t * rp.speed + rp.offset) % 1;
        const r = prog * maxR * 0.95;
        const px = cx + Math.cos(rp.angle) * r;
        const py = cy + Math.sin(rp.angle) * r;
        ctx.fillStyle = rp.color;
        ctx.globalAlpha = (1 - prog) * 0.62;
        ctx.beginPath();
        ctx.arc(px, py, 3.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Responsive perimeter placement so models frame content without vertical overlap
      const bob1 = Math.sin(t * 0.7) * 7;
      const bob2 = Math.cos(t * 0.65) * 7;
      const bob3 = Math.sin(t * 0.8 + 1.2) * 6;

      if (w < 768) {
        const mobileScale = Math.min(w, h) * 0.13;
        draw3DParabolicAntenna(w * 0.17, h * 0.21 + bob1, mobileScale * 1.05, t);
        draw3DQiskitEdgeChip(w * 0.83, h * 0.81 + bob2, mobileScale * 1.05, t);
      } else if (w < 1180) {
        const tabletScale = Math.min(w, h) * 0.145;
        draw3DParabolicAntenna(w * 0.10, h * 0.21 + bob1, tabletScale * 1.05, t);
        draw3DPatchAntennaPCB(w * 0.11, h * 0.81 + bob2, tabletScale * 1.05, t);
        draw3DNeuralNet(w * 0.90, h * 0.21 + bob2, tabletScale, t);
        draw3DQiskitEdgeChip(w * 0.89, h * 0.81 + bob1, tabletScale * 1.05, t);
      } else {
        const desktopScale = Math.min(w, h) * 0.142;
        draw3DParabolicAntenna(w * 0.085, h * 0.20 + bob1, desktopScale * 1.08, t);
        draw3DRydbergHelix(w * 0.068, h * 0.52 + bob3, desktopScale * 0.95, t);
        draw3DPatchAntennaPCB(w * 0.092, h * 0.82 + bob2, desktopScale * 1.06, t);

        draw3DNeuralNet(w * 0.915, h * 0.20 + bob2, desktopScale, t);
        draw3DBlochSphere(w * 0.932, h * 0.52 + bob3, desktopScale * 0.95, t);
        draw3DQiskitEdgeChip(w * 0.908, h * 0.82 + bob1, desktopScale * 1.06, t);
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
