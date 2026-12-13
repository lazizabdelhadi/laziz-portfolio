"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { PROJECTS, type ProjectCardData, type SuitType } from "@/data/portfolio";
import {
  FlippableCard,
  PlayingCardShell,
} from "@/components/cards/PlayingCard";
import { ProjectArtwork } from "@/components/ornaments/EngravedArtworks";
import { GitHubBrandIcon, SuitIcon } from "@/components/ornaments/SuitIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";

type DeckFilter = "all" | SuitType;

const FILTER_OPTIONS: {
  id: DeckFilter;
  label: string;
  suit?: SuitType;
}[] = [
  { id: "all", label: "Full Deck" },
  { id: "hearts", label: "Mobile Craft", suit: "hearts" },
  { id: "spades", label: "Python & Cyber", suit: "spades" },
  { id: "diamonds", label: "Hardware & Utility", suit: "diamonds" },
];

function CollectibleProjectCard({
  project,
  index,
}: {
  project: ProjectCardData;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const isIvory = project.edition === "ivory";

  const statusBadgeClasses =
    project.status === "Upcoming"
      ? isIvory
        ? "border-burgundy/40 bg-burgundy/10 text-burgundy"
        : "border-burgundy/60 bg-burgundy/25 text-[#f09aa8]"
      : isIvory
        ? "border-obsidian/20 bg-obsidian/5 text-obsidian/80"
        : "border-gold/40 bg-gold/10 text-gold";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="h-full"
    >
      <FlippableCard
        isFlipped={flipped}
        className="h-full min-h-[540px]"
        front={
          <PlayingCardShell
            rank={project.rank}
            suit={project.suit}
            edition={project.edition}
            tiltMax={6.5}
            cornerNote={project.category}
            innerClassName="flex flex-col justify-between p-6 pt-20 pb-20"
          >
            <div>
              {/* Status Wax/Foil Tag */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase ${statusBadgeClasses}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {project.status}
                </span>
              </div>

              {/* Engraved Custom Project Preview Frame */}
              <div
                className={`mb-5 rounded-2xl border p-3 ${
                  isIvory
                    ? "border-obsidian/12 bg-obsidian/[0.03]"
                    : "border-gold/20 bg-obsidian/60"
                }`}
              >
                <ProjectArtwork
                  artworkId={project.artworkId}
                  edition={project.edition}
                />
              </div>

              {/* Title & Description */}
              <h3
                className={`font-serif text-2xl sm:text-[26px] font-semibold leading-tight ${
                  isIvory ? "text-obsidian" : "text-ivory"
                }`}
              >
                {project.title}
              </h3>

              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  isIvory ? "text-obsidian/75" : "text-ivory/72"
                }`}
              >
                {project.summary}
              </p>

              {/* Tech Stack Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-wide ${
                      isIvory
                        ? "border-obsidian/15 bg-obsidian/[0.04] text-obsidian/80"
                        : "border-gold/25 bg-charcoal/80 text-gold/90"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${
                isIvory ? "border-obsidian/12" : "border-gold/18"
              }`}
            >
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-pressed={flipped}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition cursor-pointer ${
                  isIvory
                    ? "border-burgundy/40 bg-burgundy text-ivory hover:bg-[#a1243b]"
                    : "border-gold/55 bg-gold/15 text-gold hover:bg-gold hover:text-obsidian"
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>Flip for Blueprint</span>
              </button>

              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                      isIvory
                        ? "border-obsidian/20 text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-ivory"
                        : "border-gold/30 text-ivory/80 hover:border-gold hover:text-gold"
                    }`}
                  >
                    <GitHubBrandIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    aria-label={`${project.title} live preview or inquiry`}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                      isIvory
                        ? "border-obsidian/20 text-obsidian hover:border-burgundy hover:text-burgundy"
                        : "border-gold/30 text-ivory/80 hover:border-gold hover:text-gold"
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </PlayingCardShell>
        }
        back={
          <PlayingCardShell
            rank={project.rank}
            suit={project.suit}
            edition={isIvory ? "obsidian" : "ivory"}
            tiltMax={5}
            cornerNote="CARD REVERSE // SPECS"
            innerClassName="flex flex-col justify-between p-6 pt-20 pb-20"
          >
            <div>
              <p
                className={`font-mono text-[10px] tracking-[0.22em] uppercase mb-1.5 ${
                  isIvory ? "text-gold" : "text-burgundy"
                }`}
              >
                Engineering Blueprint
              </p>
              <h3
                className={`font-serif text-2xl font-semibold ${
                  isIvory ? "text-ivory" : "text-obsidian"
                }`}
              >
                {project.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isIvory ? "text-ivory/80" : "text-obsidian/80"
                }`}
              >
                {project.details}
              </p>

              <div className="mt-5">
                <p
                  className={`font-mono text-[10px] tracking-[0.2em] uppercase mb-2.5 ${
                    isIvory ? "text-gold/80" : "text-burgundy"
                  }`}
                >
                  Key Highlights
                </p>
                <ul className="space-y-2">
                  {project.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-xs leading-relaxed ${
                        isIvory ? "text-ivory/80" : "text-obsidian/80"
                      }`}
                    >
                      <SuitIcon
                        suit={project.suit}
                        className={`w-3 h-3 mt-0.5 shrink-0 ${
                          isIvory ? "text-gold" : "text-burgundy"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${
                isIvory ? "border-gold/18" : "border-obsidian/12"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      isIvory
                        ? "border-gold/50 text-gold hover:bg-gold hover:text-obsidian"
                        : "border-obsidian/25 text-obsidian hover:bg-obsidian hover:text-ivory"
                    }`}
                  >
                    <GitHubBrandIcon className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      isIvory
                        ? "border-ivory/30 text-ivory hover:border-gold hover:text-gold"
                        : "border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-ivory"
                    }`}
                  >
                    <span>Request Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-pressed={flipped}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition cursor-pointer ${
                  isIvory
                    ? "border-gold/40 text-gold hover:bg-gold/15"
                    : "border-burgundy/35 text-burgundy hover:bg-burgundy/10"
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

export function ProjectsDeck() {
  const [filter, setFilter] = useState<DeckFilter>("all");

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.suit === filter);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeader
        cardCode="Card IV · The Deck Collection"
        suit="spades"
        title="Collectible Technical Builds"
        subtitle="Each project is crafted like a signature card in the deck—combining bespoke architecture, resilient engineering, and tactile design. Flip any card to inspect its blueprint."
      />

      {/* Interactive Suit Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by suit"
        className="mb-12 flex flex-wrap items-center justify-center gap-2"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option.id)}
              className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-gold text-obsidian"
                  : "border-gold/25 bg-charcoal/70 text-ivory/75 hover:border-gold/60 hover:text-ivory"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-suit-filter"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e6cfa0] via-gold to-[#b79451]"
                />
              )}
              {option.suit && (
                <span className="relative z-10">
                  <SuitIcon suit={option.suit} className="w-3.5 h-3.5" />
                </span>
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Collectible Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <CollectibleProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
