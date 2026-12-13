import React, { useId } from "react";
import type { SuitType } from "@/data/portfolio";

interface SuitIconProps {
  suit: SuitType;
  className?: string;
  filled?: boolean;
}

export function SuitIcon({ suit, className = "w-4 h-4", filled = true }: SuitIconProps) {
  switch (suit) {
    case "spades":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.2C9.2 5.7 4 9.5 4 13.7C4 16.4 6.1 18.2 8.4 18.2C9.9 18.2 11 17.4 11.6 16.4C11.4 18.4 10.6 20.1 9.1 21.5H14.9C13.4 20.1 12.6 18.4 12.4 16.4C13 17.4 14.1 18.2 15.6 18.2C17.9 18.2 20 16.4 20 13.7C20 9.5 14.8 5.7 12 2.2Z"
            fill={filled ? "currentColor" : "none"}
            stroke={filled ? "none" : "currentColor"}
            strokeWidth={filled ? 0 : 1.4}
          />
        </svg>
      );
    case "hearts":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 20.8C12 20.8 3.6 15.1 3.6 9.3C3.6 6.2 6 4 8.7 4C10.4 4 11.4 4.9 12 6C12.6 4.9 13.6 4 15.3 4C18 4 20.4 6.2 20.4 9.3C20.4 15.1 12 20.8 12 20.8Z"
            fill={filled ? "currentColor" : "none"}
            stroke={filled ? "none" : "currentColor"}
            strokeWidth={filled ? 0 : 1.4}
          />
        </svg>
      );
    case "diamonds":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.4C14.1 6.2 16.5 9.1 20.2 12C16.5 14.9 14.1 17.8 12 21.6C9.9 17.8 7.5 14.9 3.8 12C7.5 9.1 9.9 6.2 12 2.4Z"
            fill={filled ? "currentColor" : "none"}
            stroke={filled ? "none" : "currentColor"}
            strokeWidth={filled ? 0 : 1.4}
          />
        </svg>
      );
    case "clubs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5C9.8 2.5 8.1 4.2 8.1 6.3C8.1 7.6 8.7 8.7 9.7 9.4C8.9 9.1 8 8.9 7 9C4.9 9.2 3.3 11 3.5 13.2C3.7 15.3 5.5 16.8 7.6 16.6C9.1 16.5 10.3 15.6 10.9 14.4C10.9 17.2 10.1 19.6 8.6 21.5H15.4C13.9 19.6 13.1 17.2 13.1 14.4C13.7 15.6 14.9 16.5 16.4 16.6C18.5 16.8 20.3 15.3 20.5 13.2C20.7 11 19.1 9.2 17 9C16 8.9 15.1 9.1 14.3 9.4C15.3 8.7 15.9 7.6 15.9 6.3C15.9 4.2 14.2 2.5 12 2.5Z"
            fill={filled ? "currentColor" : "none"}
            stroke={filled ? "none" : "currentColor"}
            strokeWidth={filled ? 0 : 1.4}
          />
        </svg>
      );
  }
}

export function JokerStarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2.2" fill="#0B0B0D" />
    </svg>
  );
}

interface LAMonogramProps {
  className?: string;
  tone?: "gold" | "ivory" | "dark";
}

export function LAMonogram({ className = "w-14 h-14", tone = "gold" }: LAMonogramProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `la-foil-${uid}`;
  const strokeMain = tone === "dark" ? "#0B0B0D" : `url(#${gradId})`;
  const accentColor = tone === "dark" ? "#8B1E32" : "#C8A96A";
  const letterPrimary = tone === "dark" ? "#0B0B0D" : "#F5F0E6";

  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="LA Monogram" role="img">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4E5C0" />
          <stop offset="45%" stopColor="#C8A96A" />
          <stop offset="100%" stopColor="#8E6E37" />
        </linearGradient>
      </defs>

      {/* Outer diamond & octagonal precision frame */}
      <polygon
        points="60,6 114,60 60,114 6,60"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <polygon
        points="60,13 107,60 60,107 13,60"
        fill="none"
        stroke={accentColor}
        strokeWidth="0.65"
        strokeOpacity="0.55"
      />
      <circle
        cx="60"
        cy="60"
        r="38"
        fill="none"
        stroke={accentColor}
        strokeWidth="0.7"
        strokeDasharray="2 3"
        strokeOpacity="0.5"
      />

      {/* Micro PCB nodal dots */}
      <circle cx="60" cy="6" r="2" fill={accentColor} />
      <circle cx="114" cy="60" r="2" fill={accentColor} />
      <circle cx="60" cy="114" r="2" fill={accentColor} />
      <circle cx="6" cy="60" r="2" fill={accentColor} />

      {/* Top micro spade crest */}
      <path
        d="M60 19C57.6 22 54.4 24.4 54.4 26.8C54.4 28.2 55.5 29.2 56.9 29.2C58 29.2 58.9 28.5 59.4 27.6C59.2 29.2 58.7 30.4 57.7 31.3H62.3C61.3 30.4 60.8 29.2 60.6 27.6C61.1 28.5 62 29.2 63.1 29.2C64.5 29.2 65.6 28.2 65.6 26.8C65.6 24.4 62.4 22 60 19Z"
        fill={accentColor}
      />

      {/* Interlocking Editorial Serif L & A */}
      <g>
        {/* Letter L */}
        <path
          d="M34 42H44.5V43.8C42.2 44.1 41.5 44.9 41.5 47.4V75.2H52.5C55.8 75.2 57.2 73.7 58.3 69.8H60.2L59.5 77.6H34V75.8C36.4 75.5 37.1 74.7 37.1 72.1V47.4C37.1 44.9 36.4 44.1 34 43.8V42Z"
          fill={letterPrimary}
        />
        {/* Letter A overlapping delicately */}
        <path
          d="M52 77.6V75.8C54.3 75.4 55.4 74.3 56.8 70.9L68.4 41.6H71.2L83 71.1C84.2 74.2 85.2 75.4 87.5 75.8V77.6H74.8V75.8C77.4 75.5 78.2 74.6 77.4 72.2L74.8 65.2H61.8L59.4 71.8C58.4 74.4 59.3 75.5 62 75.8V77.6H52ZM62.7 62.7H73.9L68.3 47.7L62.7 62.7Z"
          fill={`url(#${gradId})`}
        />
      </g>

      {/* Bottom decorative underline & jewel */}
      <line
        x1="40"
        y1="85"
        x2="80"
        y2="85"
        stroke={accentColor}
        strokeWidth="0.9"
        strokeOpacity="0.8"
      />
      <polygon points="60,88 63,91.5 60,95 57,91.5" fill={accentColor} />
    </svg>
  );
}

export function CardCornerOrnament({
  position,
  color = "#C8A96A",
}: {
  position: "tl" | "tr" | "bl" | "br";
  color?: string;
}) {
  const rotation =
    position === "tl"
      ? "rotate(0)"
      : position === "tr"
        ? "rotate(90)"
        : position === "br"
          ? "rotate(180)"
          : "rotate(270)";

  return (
    <svg
      viewBox="0 0 36 36"
      className="w-7 h-7 pointer-events-none select-none"
      style={{ transform: rotation }}
      aria-hidden="true"
    >
      <path
        d="M2 22V6C2 3.8 3.8 2 6 2H22"
        fill="none"
        stroke={color}
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      <path
        d="M6 15V7.5C6 6.7 6.7 6 7.5 6H15"
        fill="none"
        stroke={color}
        strokeWidth="0.7"
        strokeOpacity="0.45"
      />
      <circle cx="6" cy="6" r="1.4" fill={color} fillOpacity="0.85" />
      <path
        d="M10 2C10 4.5 8 6.5 5.5 6.5"
        fill="none"
        stroke={color}
        strokeWidth="0.75"
        strokeOpacity="0.5"
      />
    </svg>
  );
}

export function CardBackArtwork() {
  return (
    <div className="relative w-full h-full card-back-lattice rounded-[inherit] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
      {/* Double engraved gold foil border */}
      <div className="absolute inset-3 rounded-xl border border-gold/45 pointer-events-none" />
      <div className="absolute inset-4.5 rounded-lg border border-gold/25 pointer-events-none" />

      {/* Ornamental corners */}
      <div className="absolute top-3.5 left-3.5">
        <CardCornerOrnament position="tl" />
      </div>
      <div className="absolute top-3.5 right-3.5">
        <CardCornerOrnament position="tr" />
      </div>
      <div className="absolute bottom-3.5 left-3.5">
        <CardCornerOrnament position="bl" />
      </div>
      <div className="absolute bottom-3.5 right-3.5">
        <CardCornerOrnament position="br" />
      </div>

      {/* Symmetrical decorative SVG medallion */}
      <svg
        viewBox="0 0 260 360"
        className="w-full h-full max-w-[260px] max-h-[360px] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="back-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5A3" />
            <stop offset="50%" stopColor="#C8A96A" />
            <stop offset="100%" stopColor="#8A6B34" />
          </linearGradient>
        </defs>

        {/* Central symmetrical diamond lozenge */}
        <polygon
          points="130,30 228,180 130,330 32,180"
          fill="none"
          stroke="url(#back-gold)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <polygon
          points="130,52 210,180 130,308 50,180"
          fill="none"
          stroke="#C8A96A"
          strokeWidth="0.65"
          strokeDasharray="3 4"
          strokeOpacity="0.4"
        />

        {/* Top & bottom symmetrical filigree arcs */}
        <circle cx="130" cy="180" r="68" fill="#0B0B0D" fillOpacity="0.88" stroke="url(#back-gold)" strokeWidth="1.2" />
        <circle cx="130" cy="180" r="58" fill="none" stroke="#8B1E32" strokeWidth="0.9" strokeOpacity="0.7" />
        <circle cx="130" cy="180" r="50" fill="none" stroke="#C8A96A" strokeWidth="0.6" strokeDasharray="2 3" strokeOpacity="0.65" />

        {/* Symmetrical 4-suit compass points */}
        <polygon points="130,84 135,96 130,108 125,96" fill="#C8A96A" fillOpacity="0.85" />
        <polygon points="130,276 135,264 130,252 125,264" fill="#C8A96A" fillOpacity="0.85" />
        <polygon points="44,180 56,185 68,180 56,175" fill="#C8A96A" fillOpacity="0.7" />
        <polygon points="216,180 204,185 192,180 204,175" fill="#C8A96A" fillOpacity="0.7" />

        {/* Mirrored circuit hairlines */}
        <path d="M130 30V84 M130 276V330 M32 180H62 M198 180H228" stroke="#C8A96A" strokeWidth="0.7" strokeOpacity="0.5" />
        <circle cx="130" cy="54" r="3" fill="#8B1E32" stroke="#C8A96A" strokeWidth="0.8" />
        <circle cx="130" cy="306" r="3" fill="#8B1E32" stroke="#C8A96A" strokeWidth="0.8" />
      </svg>

      {/* Center LA Seal */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <LAMonogram className="w-20 h-20 drop-shadow-[0_0_24px_rgba(200,169,106,0.28)]" />
        <span className="mt-1 font-mono text-[9px] tracking-[0.34em] text-gold/75 uppercase">
          ATELIER DECK
        </span>
      </div>
    </div>
  );
}

export function GitHubBrandIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedInBrandIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
