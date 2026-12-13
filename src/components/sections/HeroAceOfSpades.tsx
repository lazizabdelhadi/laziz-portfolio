"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, RotateCw, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  FlippableCard,
  PlayingCardShell,
} from "@/components/cards/PlayingCard";
import { AceOfSpadesEmblem } from "@/components/ornaments/EngravedArtworks";
import {
  CardBackArtwork,
  LAMonogram,
  SuitIcon,
} from "@/components/ornaments/SuitIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroAceOfSpades() {
  // Start face-down briefly, then flip 180° on entry to reveal the Ace of Spades
  const [showBack, setShowBack] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBack(false);
    }, 380);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToDeck = () => {
    const aboutEl = document.getElementById("about");
    aboutEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      {/* Subtle Edition Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mb-7 flex flex-wrap items-center justify-center gap-3 text-center"
      >
        <span className="h-px w-8 bg-gold/45 hidden sm:inline-block" />
        <span className="font-mono text-[11px] tracking-[0.28em] text-gold/85 uppercase">
          {PERSONAL_INFO.editionCode}
        </span>
        <span className="h-px w-8 bg-gold/45 hidden sm:inline-block" />
      </motion.div>

      {/* Centerpiece Stacked Deck + Ace of Spades Card */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[820px]"
      >
        {/* Physical Fanned Deck Cards Behind the Centerpiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden sm:block"
        >
          <div className="absolute inset-0 -rotate-3 translate-x-[-18px] translate-y-3 rounded-[24px] border border-gold/20 bg-[#111114]/90 shadow-2xl" />
          <div className="absolute inset-0 rotate-3 translate-x-[18px] translate-y-3 rounded-[24px] border border-burgundy/30 bg-[#141114]/90 shadow-2xl" />
        </div>

        {/* Flippable Hero Ace of Spades */}
        <FlippableCard
          isFlipped={showBack}
          className="min-h-[560px] sm:min-h-[590px]"
          front={
            <PlayingCardShell
              rank="A"
              suit="spades"
              edition="obsidian"
              tiltMax={4.5}
              cornerNote="NO. 01 // IDENTITY"
              innerClassName="flex flex-col items-center justify-between px-6 pt-18 pb-18 sm:px-14 sm:pt-16 sm:pb-16 text-center"
            >
              {/* Top Monogram & Suit Divider */}
              <div className="flex flex-col items-center gap-3">
                <LAMonogram className="w-16 h-16 sm:w-[74px] sm:h-[74px]" />
                <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.3em] text-gold/75 uppercase">
                  <SuitIcon suit="spades" className="w-3 h-3 text-gold" />
                  <span>THE ACE OF SPADES</span>
                  <SuitIcon suit="spades" className="w-3 h-3 text-gold" />
                </div>
              </div>

              {/* Central Engraved Spade + Editorial Identity */}
              <div className="my-5 flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-3"
                >
                  <AceOfSpadesEmblem className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_0_28px_rgba(200,169,106,0.18)]" />
                </motion.div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[0.14em] text-gold-foil leading-tight">
                  {PERSONAL_INFO.upperName}
                </h1>

                <p className="mt-3 font-serif text-lg sm:text-2xl italic tracking-wide text-ivory/90">
                  {PERSONAL_INFO.subtitle}
                </p>

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-ivory/70">
                  {PERSONAL_INFO.tagline}
                </p>
              </div>

              {/* Interactive Card Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
                <MagneticButton
                  variant="ivory"
                  onClick={scrollToDeck}
                  ariaLabel="Explore My Deck"
                >
                  <span>Explore My Deck</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  variant="gold"
                  href="#projects"
                  ariaLabel="Browse Projects Deck"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>View Deck Collection</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => setShowBack(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-charcoal/80 px-4 py-2.5 font-mono text-[11px] tracking-[0.15em] text-ivory/75 transition hover:border-gold/70 hover:text-gold cursor-pointer"
                  aria-label="Flip Ace of Spades to reveal card back"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>FLIP BACK</span>
                </button>
              </div>
            </PlayingCardShell>
          }
          back={
            <div className="h-full min-h-[560px] sm:min-h-[590px] w-full rounded-[22px] border border-gold/55 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.9)] overflow-hidden relative">
              <CardBackArtwork />
              <div className="absolute bottom-8 inset-x-0 flex justify-center z-30">
                <button
                  type="button"
                  onClick={() => setShowBack(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-obsidian/90 px-5 py-2.5 font-mono text-xs tracking-[0.18em] text-gold shadow-lg backdrop-blur-sm transition hover:bg-gold hover:text-obsidian cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>DEAL FACE UP</span>
                </button>
              </div>
            </div>
          }
        />
      </motion.div>

      {/* Scroll Cue with Animated Suit Symbols */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-2 text-ivory/55 transition-colors hover:text-gold"
        aria-label="Scroll to King of Hearts About section"
      >
        <div className="flex items-center gap-3">
          <SuitIcon suit="spades" className="w-3 h-3 text-gold/60" />
          <SuitIcon suit="hearts" className="w-3 h-3 text-[#d4465c]/70" />
          <SuitIcon suit="diamonds" className="w-3 h-3 text-[#d4465c]/70" />
          <SuitIcon suit="clubs" className="w-3 h-3 text-gold/60" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
          Draw Next Card
        </span>
      </motion.a>
    </section>
  );
}
