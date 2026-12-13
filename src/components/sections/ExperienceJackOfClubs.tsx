"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { EXPERIENCES } from "@/data/portfolio";
import { PlayingCardShell } from "@/components/cards/PlayingCard";
import { JackOfClubsIllustration } from "@/components/ornaments/EngravedArtworks";
import { SuitIcon } from "@/components/ornaments/SuitIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceJackOfClubs() {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeader
        cardCode="Card V · The Jack of Clubs"
        suit="clubs"
        title="Leadership, Operations & Community"
        subtitle="A sequential hand of experiences—leading club logistics, organizing hackathons, guiding Arduino and PCB workshops, and energizing technical communities."
      />

      {/* Anchor Court Header Card: Jack of Clubs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="mb-12"
      >
        <PlayingCardShell
          rank="J"
          suit="clubs"
          edition="obsidian"
          tiltMax={3}
          cornerNote="COURT ANCHOR // VALET DE TRÈFLE"
          innerClassName="p-6 pt-18 pb-18 sm:p-10 sm:pt-18 sm:pb-18"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:text-left text-center">
              <div className="shrink-0 rounded-2xl border border-gold/30 bg-obsidian/70 p-3">
                <JackOfClubsIllustration className="w-24 h-24 sm:w-28 sm:h-28" />
              </div>
              <div className="max-w-xl">
                <p className="font-mono text-[11px] tracking-[0.24em] text-gold uppercase">
                  The Jack of Clubs Sequence
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ivory">
                  Orchestrating Teams, Hardware Labs & Live Events
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-ivory/75">
                  Across Hive Club logistics leadership, hackathons, AV technical
                  operations, and hands-on PCB workshops, the Club suit reflects
                  action, coordination, and shared technical momentum.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap justify-center gap-2 md:flex-col md:items-end">
              <span className="rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-gold">
                05 SEQUENCE CARDS
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-ivory/50 uppercase">
                SELECT ANY CARD TO FOCUS
              </span>
            </div>
          </div>
        </PlayingCardShell>
      </motion.div>

      {/* Sequence Timeline Rail + Interconnected Playing Cards */}
      <div className="relative">
        {/* Horizontal Connector Line on Large Screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-11 left-8 right-8 hidden h-px bg-gradient-to-r from-gold/10 via-gold/45 to-gold/10 xl:block"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
          {EXPERIENCES.map((exp, index) => {
            const isSelected = selectedId === exp.id;
            const isRedSuit = exp.suit === "hearts" || exp.suit === "diamonds";

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="relative flex flex-col"
              >
                {/* Sequence Marker Node */}
                <div className="mb-4 flex items-center gap-3 px-2">
                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-gold bg-gold text-obsidian shadow-[0_0_20px_rgba(200,169,106,0.45)]"
                        : "border-gold/35 bg-charcoal text-gold/80"
                    }`}
                  >
                    0{index + 1}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ivory/60 uppercase">
                    {exp.period}
                  </span>
                </div>

                {/* Experience Playing Card */}
                <button
                  type="button"
                  onClick={() => setSelectedId(exp.id)}
                  aria-pressed={isSelected}
                  className="text-left h-full cursor-pointer rounded-[22px] focus-visible:outline-gold"
                >
                  <PlayingCardShell
                    rank={exp.rank}
                    suit={exp.suit}
                    edition={isSelected ? "ivory" : "obsidian"}
                    tiltMax={5}
                    showOrnaments={false}
                    innerClassName="flex flex-col justify-between p-5 pt-20 pb-20"
                    className={`h-full min-h-[395px] transition-transform duration-300 ${
                      isSelected ? "ring-2 ring-gold/80 ring-offset-2 ring-offset-obsidian" : ""
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                            isSelected
                              ? "text-burgundy font-semibold"
                              : isRedSuit
                                ? "text-[#e06a7c]"
                                : "text-gold"
                          }`}
                        >
                          {exp.organization}
                        </span>
                      </div>

                      <h4
                        className={`font-serif text-xl font-semibold leading-snug ${
                          isSelected ? "text-obsidian" : "text-ivory"
                        }`}
                      >
                        {exp.role}
                      </h4>

                      <p
                        className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                          isSelected ? "text-obsidian/55" : "text-ivory/50"
                        }`}
                      >
                        {exp.location}
                      </p>

                      <p
                        className={`mt-3 text-xs leading-relaxed ${
                          isSelected ? "text-obsidian/80" : "text-ivory/75"
                        }`}
                      >
                        {exp.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((point) => (
                          <li
                            key={point}
                            className={`flex items-start gap-2 text-[11px] leading-relaxed ${
                              isSelected ? "text-obsidian/80" : "text-ivory/70"
                            }`}
                          >
                            <SuitIcon
                              suit={exp.suit}
                              className={`w-2.5 h-2.5 mt-1 shrink-0 ${
                                isSelected ? "text-burgundy" : "text-gold"
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`mt-4 flex flex-wrap gap-1.5 pt-3 border-t ${
                        isSelected ? "border-obsidian/12" : "border-gold/18"
                      }`}
                    >
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase ${
                            isSelected
                              ? "bg-obsidian/10 text-obsidian/80"
                              : "bg-gold/10 text-gold/85"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </PlayingCardShell>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
