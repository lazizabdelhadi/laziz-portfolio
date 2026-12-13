"use client";

import React, { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { SuitIcon } from "@/components/ornaments/SuitIcons";

export function AmbientDeckBackdrop() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.3);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 24 });

  const pctX = useTransform(smoothX, (v) => `${v * 100}%`);
  const pctY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${pctX} ${pctY}, rgba(200, 169, 106, 0.085), rgba(139, 30, 50, 0.03) 45%, transparent 72%)`;

  const { scrollYProgress } = useScroll();
  const yLayerOne = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yLayerTwo = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const rotateWatermark = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Paper Grain */}
      <div className="paper-grain absolute inset-0 opacity-85" />

      {/* Interactive Ambient Foil Glow Following Cursor */}
      <motion.div style={{ background: spotlight }} className="absolute inset-0" />

      {/* Subtle Table Grid Hairlines */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #C8A96A 1px, transparent 1px), linear-gradient(to bottom, #C8A96A 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Parallax Floating Engraved Suit Silhouettes */}
      <motion.div
        style={{ y: yLayerOne, rotate: rotateWatermark }}
        className="absolute -top-12 right-[6%] text-gold/[0.04]"
      >
        <SuitIcon suit="spades" className="w-72 h-72" filled={false} />
      </motion.div>

      <motion.div
        style={{ y: yLayerTwo }}
        className="absolute top-[42%] -left-16 text-burgundy/[0.08]"
      >
        <SuitIcon suit="hearts" className="w-64 h-64" filled={false} />
      </motion.div>

      <motion.div
        style={{ y: yLayerOne }}
        className="absolute bottom-[12%] right-[10%] text-gold/[0.04]"
      >
        <SuitIcon suit="diamonds" className="w-56 h-56" filled={false} />
      </motion.div>
    </div>
  );
}
