"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { SuitType } from "@/data/portfolio";
import {
  CardCornerOrnament,
  JokerStarIcon,
  SuitIcon,
} from "@/components/ornaments/SuitIcons";

export type CardEdition = "obsidian" | "ivory";
export type CardSuitOrJoker = SuitType | "joker";

interface PlayingCardShellProps {
  rank: string;
  suit: CardSuitOrJoker;
  edition?: CardEdition;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  enableTilt?: boolean;
  tiltMax?: number;
  showBottomIndex?: boolean;
  showOrnaments?: boolean;
  hideCornerIndices?: boolean;
  cornerNote?: string;
}

function getSuitColorClass(suit: CardSuitOrJoker, edition: CardEdition) {
  const isRed = suit === "hearts" || suit === "diamonds";
  if (edition === "ivory") {
    return isRed ? "text-burgundy" : "text-obsidian";
  }
  return isRed ? "text-[#d4465c]" : "text-gold";
}

export function CardIndexCorner({
  rank,
  suit,
  edition,
  inverted = false,
}: {
  rank: string;
  suit: CardSuitOrJoker;
  edition: CardEdition;
  inverted?: boolean;
}) {
  const colorClass = getSuitColorClass(suit, edition);

  return (
    <div
      className={`pointer-events-none select-none flex flex-col items-center leading-none ${colorClass} ${
        inverted ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <span className="font-display text-sm sm:text-base font-semibold tracking-wider">
        {rank}
      </span>
      <span className="mt-1">
        {suit === "joker" ? (
          <JokerStarIcon className="w-3.5 h-3.5" />
        ) : (
          <SuitIcon suit={suit} className="w-3.5 h-3.5" />
        )}
      </span>
    </div>
  );
}

export function PlayingCardShell({
  rank,
  suit,
  edition = "obsidian",
  children,
  className = "",
  innerClassName = "",
  enableTilt = true,
  tiltMax = 7,
  showBottomIndex = true,
  showOrnaments = true,
  hideCornerIndices = false,
  cornerNote,
}: PlayingCardShellProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springX = useSpring(pointerX, { stiffness: 220, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [tiltMax, -tiltMax]);
  const rotateY = useTransform(springX, [0, 1], [-tiltMax, tiltMax]);
  const lightX = useTransform(springX, (v) => `${v * 100}%`);
  const lightY = useTransform(springY, (v) => `${v * 100}%`);

  const foilSheen = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, ${
    edition === "ivory"
      ? "rgba(200, 169, 106, 0.22)"
      : "rgba(200, 169, 106, 0.16)"
  }, transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const isIvory = edition === "ivory";

  return (
    <div className={`perspective-1600 ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={enableTilt ? { rotateX, rotateY } : undefined}
        className={`group/card relative h-full w-full overflow-hidden rounded-[22px] transition-shadow duration-500 ${
          isIvory
            ? "ivory-linen text-obsidian border border-gold/75 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)]"
            : "obsidian-stock text-ivory border border-gold/45 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.88)]"
        }`}
      >
        {/* Specular Foil Cursor Light */}
        <motion.div
          aria-hidden="true"
          style={{ background: foilSheen }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />

        {/* Double Vintage Card Frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-2.5 rounded-[15px] border ${
            isIvory ? "border-obsidian/15" : "border-gold/25"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3.5 rounded-[12px] border ${
            isIvory ? "border-gold/50" : "border-gold/15"
          }`}
        />

        {/* Corner Ornaments */}
        {showOrnaments && (
          <>
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20">
              <div className="scale-[0.68] origin-top-left">
                <CardCornerOrnament
                  position="tl"
                  color={isIvory ? "#8B1E32" : "#C8A96A"}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute top-2.5 right-2.5 z-20">
              <div className="scale-[0.68] origin-top-right">
                <CardCornerOrnament
                  position="tr"
                  color={isIvory ? "#8B1E32" : "#C8A96A"}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20">
              <div className="scale-[0.68] origin-bottom-left">
                <CardCornerOrnament
                  position="bl"
                  color={isIvory ? "#8B1E32" : "#C8A96A"}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-20">
              <div className="scale-[0.68] origin-bottom-right">
                <CardCornerOrnament
                  position="br"
                  color={isIvory ? "#8B1E32" : "#C8A96A"}
                />
              </div>
            </div>
          </>
        )}

        {/* Top-Left & Bottom-Right Card Indices */}
        {!hideCornerIndices && (
          <>
            <div className="pointer-events-none absolute top-6 left-6 z-20">
              <CardIndexCorner rank={rank} suit={suit} edition={edition} />
            </div>
            {cornerNote && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-6.5 right-7 z-20 max-w-[56%] truncate text-right font-mono text-[10px] tracking-[0.2em] uppercase ${
                  isIvory ? "text-obsidian/55" : "text-gold/70"
                }`}
              >
                {cornerNote}
              </div>
            )}
            {showBottomIndex && (
              <div className="pointer-events-none absolute bottom-6 right-6 z-20">
                <CardIndexCorner
                  rank={rank}
                  suit={suit}
                  edition={edition}
                  inverted
                />
              </div>
            )}
          </>
        )}

        {/* Main Content */}
        <div className={`relative z-20 h-full ${innerClassName}`}>{children}</div>
      </motion.div>
    </div>
  );
}

interface FlippableCardProps {
  isFlipped: boolean;
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export function FlippableCard({
  isFlipped,
  front,
  back,
  className = "",
}: FlippableCardProps) {
  return (
    <div className={`perspective-1600 ${className}`}>
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 115,
          damping: 18,
          mass: 0.9,
        }}
        className="preserve-3d grid h-full w-full grid-cols-1"
      >
        <div
          aria-hidden={isFlipped}
          inert={isFlipped || undefined}
          className={`backface-hidden col-start-1 row-start-1 h-full w-full ${
            isFlipped ? "pointer-events-none" : ""
          }`}
        >
          {front}
        </div>
        <div
          aria-hidden={!isFlipped}
          inert={!isFlipped || undefined}
          className={`backface-hidden rotate-y-180 col-start-1 row-start-1 h-full w-full ${
            !isFlipped ? "pointer-events-none" : ""
          }`}
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
}
