"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { RotateCw } from "lucide-react";
import { SKILL_SUITS, type SkillGroup } from "@/data/portfolio";
import {
  FlippableCard,
  PlayingCardShell,
} from "@/components/cards/PlayingCard";
import { SuitIcon } from "@/components/ornaments/SuitIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";

function SuitSkillCard({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const isRedSuit = group.suit === "hearts" || group.suit === "diamonds";
  const edition = isRedSuit ? "ivory" : "obsidian";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      className="h-full"
    >
      <FlippableCard
        isFlipped={flipped}
        className="h-full min-h-[470px]"
        front={
          <PlayingCardShell
            rank={group.rank}
            suit={group.suit}
            edition={edition}
            tiltMax={6}
            cornerNote={group.domain}
            innerClassName="flex flex-col justify-between p-6 pt-20 pb-20"
          >
            <div>
              {/* Central Suit Pip Medallion */}
              <div className="mb-5 flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    isRedSuit
                      ? "border-burgundy/30 bg-burgundy/10 text-burgundy"
                      : "border-gold/40 bg-gold/10 text-gold"
                  }`}
                >
                  <SuitIcon suit={group.suit} className="w-6 h-6" />
                </div>
                <div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.22em] uppercase ${
                      isRedSuit ? "text-burgundy" : "text-gold"
                    }`}
                  >
                    Suit of {group.suit}
                  </span>
                  <h3
                    className={`font-serif text-2xl font-semibold leading-tight ${
                      isRedSuit ? "text-obsidian" : "text-ivory"
                    }`}
                  >
                    {group.title}
                  </h3>
                </div>
              </div>

              <p
                className={`mb-5 text-xs sm:text-sm leading-relaxed ${
                  isRedSuit ? "text-obsidian/75" : "text-ivory/70"
                }`}
              >
                {group.description}
              </p>

              {/* 4 Skill Rows (mirroring the 4 pips of a suit) */}
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors ${
                      isRedSuit
                        ? "border-obsidian/10 bg-obsidian/[0.03] hover:border-burgundy/35"
                        : "border-gold/20 bg-obsidian/55 hover:border-gold/55"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <SuitIcon
                        suit={group.suit}
                        className={`w-3 h-3 shrink-0 ${
                          isRedSuit ? "text-burgundy" : "text-gold"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold ${
                          isRedSuit ? "text-obsidian" : "text-ivory"
                        }`}
                      >
                        {skill.name}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[10px] tracking-wider uppercase ${
                        isRedSuit ? "text-obsidian/55" : "text-gold/75"
                      }`}
                    >
                      {skill.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-start">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-pressed={flipped}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition cursor-pointer ${
                  isRedSuit
                    ? "border-burgundy/35 text-burgundy hover:bg-burgundy hover:text-ivory"
                    : "border-gold/40 text-gold hover:bg-gold hover:text-obsidian"
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>Inspect Craft</span>
              </button>
            </div>
          </PlayingCardShell>
        }
        back={
          <PlayingCardShell
            rank={group.rank}
            suit={group.suit}
            edition={edition === "ivory" ? "obsidian" : "ivory"}
            tiltMax={5}
            cornerNote="FIELD APPLICATION"
            innerClassName="flex flex-col justify-between p-6 pt-20 pb-20"
          >
            <div>
              <p
                className={`font-mono text-[10px] tracking-[0.24em] uppercase mb-2 ${
                  edition === "ivory" ? "text-gold" : "text-burgundy"
                }`}
              >
                Applied Discipline
              </p>
              <h3
                className={`font-serif text-2xl font-semibold mb-4 ${
                  edition === "ivory" ? "text-ivory" : "text-obsidian"
                }`}
              >
                {group.title}
              </h3>

              <div className="space-y-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`rounded-xl border p-3 ${
                      edition === "ivory"
                        ? "border-gold/20 bg-obsidian/50"
                        : "border-obsidian/12 bg-obsidian/[0.04]"
                    }`}
                  >
                    <p
                      className={`text-xs font-bold tracking-wide uppercase ${
                        edition === "ivory" ? "text-gold" : "text-burgundy"
                      }`}
                    >
                      {skill.name}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        edition === "ivory" ? "text-ivory/80" : "text-obsidian/80"
                      }`}
                    >
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <p
                className={`font-serif text-sm italic ${
                  edition === "ivory" ? "text-ivory/70" : "text-obsidian/70"
                }`}
              >
                {group.craftNote}
              </p>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-pressed={flipped}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition cursor-pointer ${
                  edition === "ivory"
                    ? "border-gold/50 text-gold hover:bg-gold hover:text-obsidian"
                    : "border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-ivory"
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>Front</span>
              </button>
            </div>
          </PlayingCardShell>
        }
      />
    </motion.div>
  );
}

export function SkillsFourSuits() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeader
        cardCode="Card III · The Four Suits"
        suit="diamonds"
        title="Disciplines Across Every Suit"
        subtitle="Each suit represents a pillar of my toolkit—combining black-suit systems precision with red-suit product empathy and hardware craft. Click any card to inspect field applications."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {SKILL_SUITS.map((group, index) => (
          <SuitSkillCard key={group.id} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}
