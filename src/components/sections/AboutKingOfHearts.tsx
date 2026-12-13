"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { PlayingCardShell } from "@/components/cards/PlayingCard";
import { KingOfHeartsIllustration } from "@/components/ornaments/EngravedArtworks";
import { LAMonogram, SuitIcon } from "@/components/ornaments/SuitIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutKingOfHearts() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeader
        cardCode="Card II · The King of Hearts"
        suit="hearts"
        title="The Architect Behind the Deck"
        subtitle="A synthesis of hardware discipline, cross-platform mobile design, and creative problem solving."
      />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <PlayingCardShell
          rank="K"
          suit="hearts"
          edition="ivory"
          tiltMax={3.5}
          cornerNote="COURT CARD // BIOGRAPHY"
          innerClassName="p-6 pt-18 pb-18 sm:p-10 sm:pt-18 sm:pb-18 lg:p-14 lg:pt-18 lg:pb-18"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Symmetrical Engraved Court Portrait Panel */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[290px] rounded-2xl border border-obsidian/15 bg-ivory/70 p-4 shadow-inner">
                <KingOfHeartsIllustration className="w-full h-auto" />
                <div className="mt-3 flex items-center justify-between border-t border-obsidian/10 pt-2.5 font-mono text-[10px] tracking-[0.2em] text-obsidian/65 uppercase">
                  <span>SYMMETRY · COURT</span>
                  <span className="text-burgundy font-semibold">ROI DE CŒUR</span>
                </div>
              </div>
            </div>

            {/* Editorial Narrative & Identity Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="mb-4 flex items-center gap-3">
                <LAMonogram className="w-11 h-11" tone="dark" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-burgundy uppercase font-semibold">
                    About Laziz Abdelhadi
                  </p>
                  <p className="font-serif text-xl italic text-obsidian/80">
                    Electronics Engineering × Software Craft
                  </p>
                </div>
              </div>

              <blockquote className="mb-6 border-l-2 border-burgundy pl-4 font-serif text-2xl sm:text-3xl font-medium leading-snug text-obsidian">
                “{PERSONAL_INFO.aboutLead}”
              </blockquote>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-obsidian/80">
                {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Core Pillars Grid */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PERSONAL_INFO.pillars.map((pillar, index) => {
                  const icons = [Cpu, Layers, ShieldCheck, Sparkles];
                  const Icon = icons[index % icons.length];
                  return (
                    <div
                      key={pillar.label}
                      className="rounded-xl border border-obsidian/12 bg-obsidian/[0.035] p-3.5 transition-colors hover:border-burgundy/40"
                    >
                      <div className="flex items-center gap-2 text-burgundy mb-1">
                        <Icon className="w-4 h-4" />
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase font-semibold">
                          {pillar.label}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-obsidian">
                        {pillar.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Interests Ribbon */}
              <div className="mt-7 flex flex-wrap items-center gap-2 pt-4 border-t border-obsidian/10">
                <span className="inline-flex items-center gap-1.5 mr-2 font-mono text-[10px] tracking-[0.2em] text-obsidian/60 uppercase">
                  <SuitIcon suit="hearts" className="w-3 h-3 text-burgundy" />
                  <span>Focus Areas:</span>
                </span>
                {PERSONAL_INFO.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-burgundy/25 bg-burgundy/[0.07] px-3 py-1 text-xs font-medium text-burgundy"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </PlayingCardShell>
      </motion.div>
    </section>
  );
}
