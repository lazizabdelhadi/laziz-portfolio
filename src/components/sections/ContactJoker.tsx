"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Copy,
  Mail,
  RotateCw,
  Send,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { COLLABORATION_CARDS, PERSONAL_INFO } from "@/data/portfolio";
import {
  FlippableCard,
  PlayingCardShell,
} from "@/components/cards/PlayingCard";
import { JokerIllustration } from "@/components/ornaments/EngravedArtworks";
import {
  GitHubBrandIcon,
  JokerStarIcon,
  LinkedInBrandIcon,
} from "@/components/ornaments/SuitIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactJoker() {
  const [flipped, setFlipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [selectedCollabIdx, setSelectedCollabIdx] = useState(0);
  const [customMessage, setCustomMessage] = useState("");

  const activeCollab = COLLABORATION_CARDS[selectedCollabIdx];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleShufflePrompt = () => {
    setSelectedCollabIdx((prev) => (prev + 1) % COLLABORATION_CARDS.length);
  };

  const composedBody = `Hi Laziz,\n\nI'd love to collaborate on: ${activeCollab.title} (${activeCollab.suit} ${activeCollab.suitName}).\n\nProject context:\n${
    customMessage.trim() || activeCollab.prompt
  }\n\nLet's play a different game!`;

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `[Portfolio Wildcard] ${activeCollab.title}`
  )}&body=${encodeURIComponent(composedBody)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composedBody);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-5xl scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeader
        cardCode="Card VI · The Wildcard"
        suit="joker"
        title="The Joker — Unbound Collaboration"
        subtitle="Every great deck holds one card outside the rules. If you are building something ambitious across mobile apps, embedded electronics, or intelligent automation—deal me in."
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <FlippableCard
          isFlipped={flipped}
          className="min-h-[540px]"
          front={
            <PlayingCardShell
              rank="JOKER"
              suit="joker"
              edition="obsidian"
              tiltMax={4}
              cornerNote="WILDCARD // CONTACT"
              innerClassName="p-6 pt-18 pb-18 sm:p-12 sm:pt-18 sm:pb-18"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left Wildcard Illustration */}
                <div className="lg:col-span-5 flex flex-col items-center text-center">
                  <motion.div
                    animate={{ rotate: [0, 1.5, -1.5, 0] }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="rounded-2xl border border-gold/30 bg-obsidian/70 p-6 shadow-inner"
                  >
                    <JokerIllustration className="w-40 h-40 sm:w-48 sm:h-48" />
                  </motion.div>
                  <div className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-gold/80 uppercase">
                    <JokerStarIcon className="w-3 h-3" />
                    <span>THE JOKER · EDITION LA</span>
                    <JokerStarIcon className="w-3 h-3" />
                  </div>
                </div>

                {/* Right Invitation & Direct Channels */}
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] tracking-[0.24em] text-gold uppercase">
                    Open to Creative & Technical Collaborations
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ivory leading-tight">
                    Ready to build what doesn’t fit a template?
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory/75">
                    Whether it is a thoughtful Flutter mobile app, an automated
                    Python workflow, an embedded PCB prototype, or organizing a
                    technical event—reach out directly or draw a collaboration
                    prompt on the reverse of this card.
                  </p>

                  {/* Contact Cards / Links */}
                  <div className="mt-7 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/25 bg-obsidian/65 px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <Mail className="w-4 h-4 text-gold shrink-0" />
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="truncate text-sm font-medium text-ivory hover:text-gold transition-colors"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 px-3 py-1 font-mono text-[10px] tracking-wider text-gold transition hover:bg-gold hover:text-obsidian cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-gold/25 bg-obsidian/65 px-4 py-3 text-sm font-medium text-ivory transition hover:border-gold hover:text-gold"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <LinkedInBrandIcon className="w-4 h-4 text-gold" />
                          <span>LinkedIn</span>
                        </span>
                        <span className="font-mono text-[10px] tracking-widest text-ivory/45 group-hover:text-gold">
                          CONNECT →
                        </span>
                      </a>

                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-gold/25 bg-obsidian/65 px-4 py-3 text-sm font-medium text-ivory transition hover:border-gold hover:text-gold"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <GitHubBrandIcon className="w-4 h-4 text-gold" />
                          <span>GitHub</span>
                        </span>
                        <span className="font-mono text-[10px] tracking-widest text-ivory/45 group-hover:text-gold">
                          REPOS →
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Primary Wildcard CTA */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton
                      variant="burgundy"
                      onClick={() => setFlipped(true)}
                      ariaLabel="Let's Play a Different Game — open interactive collaboration card"
                    >
                      <Sparkles className="w-4 h-4 text-gold-light" />
                      <span>Let’s Play a Different Game</span>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </PlayingCardShell>
          }
          back={
            <PlayingCardShell
              rank="★"
              suit="joker"
              edition="ivory"
              tiltMax={3}
              cornerNote="DEAL YOUR WILDCARD"
              innerClassName="p-6 pt-18 pb-18 sm:p-12 sm:pt-18 sm:pb-18"
            >
              <div className="mx-auto max-w-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] text-burgundy uppercase font-semibold">
                      Interactive Joker Console
                    </p>
                    <h3 className="font-serif text-3xl font-semibold text-obsidian">
                      Choose Your Collaboration Suit
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleShufflePrompt}
                    className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-obsidian/5 px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-obsidian transition hover:border-burgundy hover:text-burgundy cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>SHUFFLE SUIT</span>
                  </button>
                </div>

                {/* 3 Selectable Collaboration Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-6">
                  {COLLABORATION_CARDS.map((card, idx) => {
                    const active = idx === selectedCollabIdx;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCollabIdx(idx)}
                        className={`rounded-xl border p-4 text-left transition cursor-pointer ${
                          active
                            ? "border-burgundy bg-burgundy text-ivory shadow-lg"
                            : "border-obsidian/15 bg-obsidian/[0.03] text-obsidian hover:border-burgundy/40"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-serif text-xl">{card.suit}</span>
                          <span className="font-mono text-[9px] uppercase tracking-widest opacity-75">
                            {card.suitName}
                          </span>
                        </div>
                        <p className="text-sm font-semibold leading-snug">
                          {card.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Prompt & Note Composer */}
                <div className="rounded-2xl border border-obsidian/15 bg-obsidian/[0.04] p-4 mb-6">
                  <p className="text-xs font-medium text-burgundy mb-2">
                    {activeCollab.prompt}
                  </p>
                  <label htmlFor="joker-note" className="sr-only">
                    Add a brief note about your idea or project
                  </label>
                  <textarea
                    id="joker-note"
                    rows={3}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Optional: Add a few words about your timeline, hardware/software idea, or event..."
                    className="w-full rounded-xl border border-obsidian/15 bg-ivory px-3.5 py-2.5 text-sm text-obsidian placeholder:text-obsidian/40 focus:border-burgundy focus:outline-none"
                  />
                </div>

                {/* Dispatch Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton variant="burgundy" href={mailtoHref}>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Email Brief</span>
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-obsidian/25 px-4 py-2.5 text-xs font-semibold text-obsidian transition hover:border-obsidian hover:bg-obsidian hover:text-ivory cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-burgundy" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-obsidian/75 uppercase transition hover:border-obsidian hover:text-obsidian cursor-pointer"
                  >
                    <RotateCw className="w-3 h-3" />
                    <span>Back to Joker</span>
                  </button>
                </div>
              </div>
            </PlayingCardShell>
          }
        />
      </motion.div>
    </section>
  );
}
