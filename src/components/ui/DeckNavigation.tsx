"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { LAMonogram, JokerStarIcon, SuitIcon } from "@/components/ornaments/SuitIcons";
import type { SuitType } from "@/data/portfolio";

interface DeckNavItem {
  id: string;
  label: string;
  rank: string;
  suit: SuitType | "joker";
}

const DECK_CARDS: DeckNavItem[] = [
  { id: "hero", label: "Ace of Spades", rank: "A", suit: "spades" },
  { id: "about", label: "King of Hearts", rank: "K", suit: "hearts" },
  { id: "skills", label: "Four Suits", rank: "IV", suit: "diamonds" },
  { id: "projects", label: "The Deck", rank: "Q", suit: "spades" },
  { id: "experience", label: "Jack of Clubs", rank: "J", suit: "clubs" },
  { id: "contact", label: "The Joker", rank: "★", suit: "joker" },
];

export function DeckNavigation() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 40);

      const threshold = window.innerHeight * 0.42;
      let current = DECK_CARDS[0].id;
      for (const item of DECK_CARDS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <>
      {/* Top Editorial Brand Header */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-obsidian/85 backdrop-blur-md border-b border-gold/20 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          <a
            href="#hero"
            className="group flex items-center gap-3 rounded-full focus-visible:outline-gold"
            aria-label="Laziz Abdelhadi — Return to Ace of Spades"
          >
            <LAMonogram className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="hidden sm:flex flex-col">
              <span className="font-display text-xs tracking-[0.26em] text-ivory">
                LAZIZ ABDELHADI
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-gold/75">
                THE PLAYING CARDS IDENTITY
              </span>
            </div>
          </a>

          {/* Compact Desktop Deck Index */}
          <nav aria-label="Deck Navigation" className="hidden md:flex items-center gap-1.5 rounded-full border border-gold/25 bg-charcoal/80 px-2 py-1.5 backdrop-blur-md">
            {DECK_CARDS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? "text-obsidian" : "text-ivory/75 hover:text-gold"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="deck-nav-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e5cf9a] via-gold to-[#b79451]"
                    />
                  )}
                  <span className="relative z-10 font-display text-[11px] font-bold">
                    {item.rank}
                  </span>
                  <span className="relative z-10">
                    {item.suit === "joker" ? (
                      <JokerStarIcon className="w-3 h-3" />
                    ) : (
                      <SuitIcon suit={item.suit} className="w-3 h-3" />
                    )}
                  </span>
                  <span className="relative z-10 hidden lg:inline">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Direct Contact Card Shortcut */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-charcoal/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] text-gold transition hover:border-gold hover:bg-gold/10"
          >
            <span>DEAL INQUIRY</span>
            <JokerStarIcon className="w-3 h-3" />
          </a>
        </div>
      </header>

      {/* Mobile Bottom Floating Card Rail */}
      <nav
        aria-label="Mobile Deck Navigation"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-gold/35 bg-obsidian/90 px-2.5 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.8)] backdrop-blur-md md:hidden"
      >
        {DECK_CARDS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={`relative flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs transition ${
                isActive ? "text-obsidian font-semibold" : "text-ivory/70"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="deck-nav-pill-mobile"
                  className="absolute inset-0 rounded-full bg-gold"
                />
              )}
              <span className="relative z-10 font-display text-[11px]">{item.rank}</span>
              <span className="relative z-10">
                {item.suit === "joker" ? (
                  <JokerStarIcon className="w-3 h-3" />
                ) : (
                  <SuitIcon suit={item.suit} className="w-3 h-3" />
                )}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
