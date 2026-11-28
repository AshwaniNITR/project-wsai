"use client";

import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    const ringScale = { current: 1, target: 1 };
    let visible = false;
    let isHoveringInteractive = false;
    let isPressed = false;
    let animId = 0;

    const setOpacity = (op: string) => {
      if (glowRef.current) glowRef.current.style.opacity = op;
      if (ringRef.current) ringRef.current.style.opacity = op;
      if (dotRef.current) dotRef.current.style.opacity = op;
    };

    const isInteractiveEl = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest(
          'a, button, [role="button"], input, select, textarea, summary, label[for]'
        )
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        current.x = target.x;
        current.y = target.y;
        setOpacity("1");
      }

      isHoveringInteractive = isInteractiveEl(e.target);
      ringScale.target = isPressed ? 0.78 : isHoveringInteractive ? 1.45 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 1.4 : isHoveringInteractive ? 0.75 : 1
        })`;
        dotRef.current.style.backgroundColor = isHoveringInteractive
          ? "#0f766e"
          : "#c2410c";
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isPressed = true;
      ringScale.target = 0.78;
      if (pulseRef.current) {
        pulseRef.current.style.left = `${e.clientX}px`;
        pulseRef.current.style.top = `${e.clientY}px`;
        pulseRef.current.classList.remove("cursor-wave-burst");
        // Force reflow so rapid clicks replay wave pulse
        void pulseRef.current.offsetWidth;
        pulseRef.current.classList.add("cursor-wave-burst");
      }
    };

    const handleMouseUp = () => {
      isPressed = false;
      ringScale.target = isHoveringInteractive ? 1.45 : 1;
    };

    const handleMouseLeave = () => {
      visible = false;
      setOpacity("0");
    };

    const handleMouseEnter = () => {
      visible = true;
      setOpacity("1");
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      ringScale.current += (ringScale.target - ringScale.current) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${ringScale.current.toFixed(
          3
        )})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? "rgba(15, 118, 110, 0.85)"
          : "rgba(194, 65, 12, 0.72)";
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      animId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9990] hidden md:block overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Ambient Copper-Teal Spotlight Follower */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-72 h-72 rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(194,65,12,0.08) 0%, rgba(15,118,110,0.05) 45%, rgba(250,247,242,0) 72%)",
          willChange: "transform, opacity",
        }}
      />

      {/* Trailing Segmented RF Crosshair Reticle Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-orange-700/75 opacity-0 transition-[opacity,border-color] duration-200 flex items-center justify-center"
        style={{ willChange: "transform, opacity" }}
      >
        <span className="absolute -top-1 w-[2px] h-1.5 bg-teal-700 rounded-full" />
        <span className="absolute -bottom-1 w-[2px] h-1.5 bg-teal-700 rounded-full" />
        <span className="absolute -left-1 h-[2px] w-1.5 bg-amber-600 rounded-full" />
        <span className="absolute -right-1 h-[2px] w-1.5 bg-amber-600 rounded-full" />
      </div>

      {/* Exact Probe Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-orange-700 shadow-[0_0_8px_rgba(194,65,12,0.55)] opacity-0 transition-[opacity,background-color] duration-150"
        style={{ willChange: "transform, opacity" }}
      />

      {/* Click Wavefront Burst Ripple */}
      <div
        ref={pulseRef}
        className="fixed w-10 h-10 -ml-5 -mt-5 rounded-full border-2 border-teal-600 opacity-0 pointer-events-none"
      />
    </div>
  );
}
