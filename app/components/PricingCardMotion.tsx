 "use client";

import { useState, type ReactNode } from "react";

interface PricingCardMotionProps {
  children: ReactNode;
  featured?: boolean;
}

export function PricingCardMotion({
  children,
  featured = false,
}: PricingCardMotionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    setPointer({ x: px, y: py });
    setTilt({
      x: ((py - 50) / 50) * -10,
      y: ((px - 50) / 50) * 10,
    });
  }

  function handleMouseLeave() {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${
          hovered ? 1.04 : 1
        })`,
        transition: hovered
          ? "transform 120ms ease-out"
          : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative h-full will-change-transform"
    >
      {/* Holographic edge glow */}
      <div
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(226, 230, 236, 0.85), rgba(0, 124, 247, 0.5) 35%, transparent 70%)`,
          opacity: hovered ? 0.9 : 0,
          transition: "opacity 250ms ease",
        }}
        className="pointer-events-none absolute -inset-[1px] rounded-2xl blur-[1px] sm:rounded-3xl"
      />

      {/* Card body */}
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-shadow duration-300 sm:rounded-3xl sm:p-8 ${
          featured
            ? "border-[#007cf7]/65 bg-surface shadow-[0_0_32px_rgba(0,124,247,0.16)]"
            : "border-border bg-surface shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
        }`}
      >
        {/* Foil glare overlay */}
        <div
          style={{
            background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255, 255, 255, 0.22) 0%, rgba(168, 212, 255, 0.14) 22%, rgba(226, 230, 236, 0.08) 40%, transparent 65%)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 250ms ease",
            mixBlendMode: "screen",
          }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Iridescent sheen */}
        <div
          style={{
            background: `linear-gradient(${115 + (pointer.x - 50) * 0.8}deg, transparent 20%, rgba(226, 230, 236, 0.12) 45%, rgba(0, 124, 247, 0.16) 52%, transparent 75%)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 250ms ease",
          }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        <div className="relative z-20 flex h-full flex-col">{children}</div>
      </div>
    </div>
  );
}