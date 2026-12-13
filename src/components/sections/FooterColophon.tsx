import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { LAMonogram, SuitIcon } from "@/components/ornaments/SuitIcons";

export function FooterColophon() {
  return (
    <footer className="relative z-10 border-t border-gold/20 bg-obsidian/90 py-12 pb-24 md:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-8 md:flex-row">
        <div className="flex items-center gap-4">
          <LAMonogram className="w-10 h-10" />
          <div>
            <p className="font-display text-sm tracking-[0.24em] text-ivory">
              {PERSONAL_INFO.upperName}
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-gold/75 uppercase">
              {PERSONAL_INFO.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gold/70">
          <SuitIcon suit="spades" className="w-3.5 h-3.5" />
          <SuitIcon suit="hearts" className="w-3.5 h-3.5 text-[#d4465c]" />
          <span className="font-mono text-[11px] tracking-[0.24em] text-ivory/55 uppercase">
            THE PLAYING CARDS IDENTITY · MMXXVI
          </span>
          <SuitIcon suit="diamonds" className="w-3.5 h-3.5 text-[#d4465c]" />
          <SuitIcon suit="clubs" className="w-3.5 h-3.5" />
        </div>

        <a
          href="#hero"
          className="font-mono text-[11px] tracking-[0.2em] text-gold/80 uppercase transition hover:text-gold"
        >
          Return to Ace ↑
        </a>
      </div>
    </footer>
  );
}
