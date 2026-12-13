"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "gold" | "ivory" | "burgundy" | "ghost";
  strength?: number;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  variant = "gold",
  strength = 0.28,
  ariaLabel,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
    gold: "border border-gold/70 bg-gradient-to-br from-[#231e15] via-[#171719] to-[#0b0b0d] text-ivory hover:border-gold hover:shadow-[0_0_28px_rgba(200,169,106,0.24)]",
    ivory:
      "border border-ivory/80 bg-ivory text-obsidian hover:bg-[#efe6d5] hover:shadow-[0_0_24px_rgba(245,240,230,0.22)]",
    burgundy:
      "border border-gold/50 bg-burgundy text-ivory hover:bg-[#a1243b] hover:border-gold hover:shadow-[0_0_28px_rgba(139,30,50,0.38)]",
    ghost:
      "border border-gold/30 bg-charcoal/60 text-ivory/90 hover:border-gold/80 hover:text-gold",
  };

  const sharedClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer select-none ${variantClasses[variant]} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
