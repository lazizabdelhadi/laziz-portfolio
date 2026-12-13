import React from "react";
import type { SuitType } from "@/data/portfolio";
import { JokerStarIcon, SuitIcon } from "@/components/ornaments/SuitIcons";

interface SectionHeaderProps {
  cardCode: string;
  suit: SuitType | "joker";
  title: string;
  subtitle: string;
  align?: "left" | "center";
}

export function SectionHeader({
  cardCode,
  suit,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isRed = suit === "hearts" || suit === "diamonds";

  return (
    <div
      className={`mb-12 sm:mb-16 ${
        isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"
      }`}
    >
      <div
        className={`inline-flex items-center gap-3 rounded-full border border-gold/30 bg-charcoal/80 px-4 py-1.5 mb-5 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className={isRed ? "text-[#d4465c]" : "text-gold"}>
          {suit === "joker" ? (
            <JokerStarIcon className="w-3.5 h-3.5" />
          ) : (
            <SuitIcon suit={suit} className="w-3.5 h-3.5" />
          )}
        </span>
        <span className="font-mono text-[11px] tracking-[0.26em] text-gold/90 uppercase">
          {cardCode}
        </span>
        <span className="h-1 w-1 rounded-full bg-gold/50" />
        <span className="font-mono text-[10px] tracking-[0.2em] text-ivory/55 uppercase">
          L.A. DECK
        </span>
      </div>

      <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ivory">
        {title}
      </h2>

      <div
        className={`mt-5 flex items-center gap-3 ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold/80" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
      </div>

      <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/75 font-light">
        {subtitle}
      </p>
    </div>
  );
}

export function SuitSectionDivider({ suit }: { suit: SuitType }) {
  const isRed = suit === "hearts" || suit === "diamonds";
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-5xl items-center gap-4 px-6 sm:px-8"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/25 to-gold/40" />
      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/30 bg-charcoal/80">
        <SuitIcon
          suit={suit}
          className={`w-3 h-3 ${isRed ? "text-[#d4465c]" : "text-gold"}`}
        />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/25 to-gold/40" />
    </div>
  );
}
