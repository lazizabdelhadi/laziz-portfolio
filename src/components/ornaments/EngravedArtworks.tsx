import React from "react";
import type { ProjectCardData } from "@/data/portfolio";

export function AceOfSpadesEmblem({ className = "w-44 h-44" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ace-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E5BF" />
          <stop offset="45%" stopColor="#C8A96A" />
          <stop offset="100%" stopColor="#8B6C37" />
        </linearGradient>
        <radialGradient id="ace-glow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#C8A96A" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#8B1E32" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0B0B0D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient radial halo */}
      <circle cx="120" cy="120" r="110" fill="url(#ace-glow)" />

      {/* Outer astrolabe engraved rings */}
      <circle cx="120" cy="120" r="96" fill="none" stroke="url(#ace-gold)" strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="84" fill="none" stroke="#C8A96A" strokeWidth="0.6" strokeOpacity="0.25" />

      {/* Fine sunburst engraving lines */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 120 + Math.cos(angle) * 62;
        const y1 = 120 + Math.sin(angle) * 62;
        const x2 = 120 + Math.cos(angle) * 94;
        const y2 = 120 + Math.sin(angle) * 94;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#C8A96A"
            strokeWidth={i % 2 === 0 ? "0.9" : "0.45"}
            strokeOpacity={i % 2 === 0 ? "0.45" : "0.22"}
          />
        );
      })}

      {/* Main luxury Spade silhouette */}
      <path
        d="M120 34C95 66 52 98 52 136C52 161 71 178 92 178C105 178 114 171 118 162C116 181 109 197 94 210H146C131 197 124 181 122 162C126 171 135 178 148 178C169 178 188 161 188 136C188 98 145 66 120 34Z"
        fill="#121216"
        stroke="url(#ace-gold)"
        strokeWidth="1.8"
      />
      {/* Inner etched border */}
      <path
        d="M120 44C99 71 61 100 61 135C61 155 77 169 94 169C106 169 114 162 120 151C126 162 134 169 146 169C163 169 179 155 179 135C179 100 141 71 120 44Z"
        fill="none"
        stroke="#C8A96A"
        strokeWidth="0.7"
        strokeOpacity="0.6"
      />

      {/* Symmetrical PCB / Filigree veins inside the Spade */}
      <path
        d="M120 56V146 M120 96L98 118H82 M120 96L142 118H158 M120 124L96 144H78 M120 124L144 144H162"
        fill="none"
        stroke="#C8A96A"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <circle cx="82" cy="118" r="2.2" fill="#C8A96A" />
      <circle cx="158" cy="118" r="2.2" fill="#C8A96A" />
      <circle cx="78" cy="144" r="2.2" fill="#C8A96A" />
      <circle cx="162" cy="144" r="2.2" fill="#C8A96A" />

      {/* Center burgundy ruby diamond core */}
      <polygon points="120,104 134,120 120,136 106,120" fill="#8B1E32" stroke="#E9D5A3" strokeWidth="1" />
      <text
        x="120"
        y="124"
        textAnchor="middle"
        fill="#F5F0E6"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.5"
        fontFamily="serif"
      >
        LA
      </text>
    </svg>
  );
}

export function KingOfHeartsIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 380" className={className} aria-label="Symmetrical King of Hearts court engraving" role="img">
      <defs>
        <linearGradient id="king-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9D39E" />
          <stop offset="50%" stopColor="#C8A96A" />
          <stop offset="100%" stopColor="#8F6E36" />
        </linearGradient>
      </defs>

      {/* Outer court frame */}
      <rect x="12" y="12" width="256" height="356" rx="10" fill="none" stroke="url(#king-gold)" strokeWidth="1.2" />
      <rect x="18" y="18" width="244" height="344" rx="7" fill="none" stroke="#8B1E32" strokeWidth="0.8" strokeOpacity="0.65" />

      {/* Diagonal symmetrical dividing ribbon */}
      <line x1="18" y1="190" x2="262" y2="190" stroke="#C8A96A" strokeWidth="0.8" strokeDasharray="4 4" strokeOpacity="0.6" />
      <circle cx="140" cy="190" r="18" fill="#F5F0E6" stroke="#8B1E32" strokeWidth="1.2" />
      <polygon points="140,178 152,190 140,202 128,190" fill="#8B1E32" />
      <text x="140" y="193.5" textAnchor="middle" fill="#F5F0E6" fontSize="8.5" fontWeight="700" fontFamily="serif">
        LA
      </text>

      {/* TOP HALF (Upright Sovereign) */}
      <g>
        {/* Architectural arch & oscilloscope halo */}
        <path d="M58 174C58 112 94 64 140 64C186 64 222 112 222 174" fill="none" stroke="#C8A96A" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M72 174C72 124 102 82 140 82C178 82 208 124 208 174" fill="none" stroke="#8B1E32" strokeWidth="0.8" strokeOpacity="0.45" />

        {/* Engraved Royal Crown with Microchip Tines */}
        <path
          d="M94 84L104 54L122 70L140 44L158 70L176 54L186 84H94Z"
          fill="#8B1E32"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        <rect x="94" y="84" width="92" height="9" rx="2" fill="#C8A96A" stroke="#0B0B0D" strokeWidth="1" />
        <circle cx="104" cy="51" r="3" fill="#C8A96A" />
        <circle cx="140" cy="41" r="3.5" fill="#C8A96A" />
        <circle cx="176" cy="51" r="3" fill="#C8A96A" />

        {/* Stylized Sovereign Bust Silhouette & Circuit Cloak */}
        <path
          d="M118 102C118 93 128 89 140 89C152 89 162 93 162 102V118C162 130 152 139 140 139C128 139 118 130 118 118V102Z"
          fill="#F5F0E6"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        {/* Visor / Optical precision band */}
        <path d="M122 109H158" stroke="#8B1E32" strokeWidth="1.4" />
        <circle cx="132" cy="109" r="1.8" fill="#0B0B0D" />
        <circle cx="148" cy="109" r="1.8" fill="#0B0B0D" />
        <path d="M133 127C137 130 143 130 147 127" fill="none" stroke="#0B0B0D" strokeWidth="1.1" />

        {/* Royal Cloak with Embedded Trace Geometry */}
        <path
          d="M84 174L104 139H176L196 174H84Z"
          fill="#171719"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        {/* Heart crest & oscilloscope wave on chest */}
        <path
          d="M140 165C140 165 126 155.5 126 147.5C126 143.5 129.2 140.5 133 140.5C135.5 140.5 137.8 141.8 140 144C142.2 141.8 144.5 140.5 147 140.5C150.8 140.5 154 143.5 154 147.5C154 155.5 140 165 140 165Z"
          fill="#8B1E32"
          stroke="#C8A96A"
          strokeWidth="0.9"
        />
        <polyline
          points="94,160 112,160 117,151 122,168 127,160 132,160"
          fill="none"
          stroke="#C8A96A"
          strokeWidth="1"
        />
        <polyline
          points="148,160 154,160 159,151 164,168 169,160 186,160"
          fill="none"
          stroke="#C8A96A"
          strokeWidth="1"
        />
      </g>

      {/* BOTTOM HALF (180° Mirrored Court Reflection) */}
      <g transform="rotate(180 140 190)">
        <path d="M58 174C58 112 94 64 140 64C186 64 222 112 222 174" fill="none" stroke="#C8A96A" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M72 174C72 124 102 82 140 82C178 82 208 124 208 174" fill="none" stroke="#8B1E32" strokeWidth="0.8" strokeOpacity="0.45" />
        <path
          d="M94 84L104 54L122 70L140 44L158 70L176 54L186 84H94Z"
          fill="#8B1E32"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        <rect x="94" y="84" width="92" height="9" rx="2" fill="#C8A96A" stroke="#0B0B0D" strokeWidth="1" />
        <circle cx="104" cy="51" r="3" fill="#C8A96A" />
        <circle cx="140" cy="41" r="3.5" fill="#C8A96A" />
        <circle cx="176" cy="51" r="3" fill="#C8A96A" />
        <path
          d="M118 102C118 93 128 89 140 89C152 89 162 93 162 102V118C162 130 152 139 140 139C128 139 118 130 118 118V102Z"
          fill="#F5F0E6"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        <path d="M122 109H158" stroke="#8B1E32" strokeWidth="1.4" />
        <circle cx="132" cy="109" r="1.8" fill="#0B0B0D" />
        <circle cx="148" cy="109" r="1.8" fill="#0B0B0D" />
        <path d="M133 127C137 130 143 130 147 127" fill="none" stroke="#0B0B0D" strokeWidth="1.1" />
        <path
          d="M84 174L104 139H176L196 174H84Z"
          fill="#171719"
          stroke="#0B0B0D"
          strokeWidth="1.2"
        />
        <path
          d="M140 165C140 165 126 155.5 126 147.5C126 143.5 129.2 140.5 133 140.5C135.5 140.5 137.8 141.8 140 144C142.2 141.8 144.5 140.5 147 140.5C150.8 140.5 154 143.5 154 147.5C154 155.5 140 165 140 165Z"
          fill="#8B1E32"
          stroke="#C8A96A"
          strokeWidth="0.9"
        />
        <polyline points="94,160 112,160 117,151 122,168 127,160 132,160" fill="none" stroke="#C8A96A" strokeWidth="1" />
        <polyline points="148,160 154,160 159,151 164,168 169,160 186,160" fill="none" stroke="#C8A96A" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function JackOfClubsIllustration({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="70" fill="none" stroke="#C8A96A" strokeWidth="0.9" strokeOpacity="0.45" />
      <circle cx="80" cy="80" r="56" fill="none" stroke="#C8A96A" strokeWidth="0.6" strokeDasharray="3 4" strokeOpacity="0.4" />
      {/* Engineering dividers / compass + club emblem */}
      <path d="M80 28L52 118M80 28L108 118" stroke="#C8A96A" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M56 88C68 96 92 96 104 88" fill="none" stroke="#8B1E32" strokeWidth="1.4" />
      <circle cx="80" cy="28" r="7" fill="#171719" stroke="#C8A96A" strokeWidth="1.4" />
      {/* Club trefoil inside */}
      <circle cx="80" cy="64" r="9" fill="#C8A96A" fillOpacity="0.9" />
      <circle cx="70" cy="78" r="9" fill="#C8A96A" fillOpacity="0.9" />
      <circle cx="90" cy="78" r="9" fill="#C8A96A" fillOpacity="0.9" />
      <path d="M77 82L72 104H88L83 82Z" fill="#C8A96A" fillOpacity="0.9" />
      {/* PCB pad markers */}
      <circle cx="52" cy="118" r="3" fill="#8B1E32" stroke="#C8A96A" strokeWidth="1" />
      <circle cx="108" cy="118" r="3" fill="#8B1E32" stroke="#C8A96A" strokeWidth="1" />
    </svg>
  );
}

export function JokerIllustration({ className = "w-36 h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="joker-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E5BF" />
          <stop offset="50%" stopColor="#C8A96A" />
          <stop offset="100%" stopColor="#8B1E32" />
        </linearGradient>
      </defs>
      {/* Celestial Star-Lozenge Paradox Crest */}
      <polygon points="90,10 170,90 90,170 10,90" fill="none" stroke="url(#joker-gold)" strokeWidth="1.2" />
      <polygon points="90,26 154,90 90,154 26,90" fill="none" stroke="#C8A96A" strokeWidth="0.6" strokeDasharray="3 3" strokeOpacity="0.6" />
      {/* Three-pronged geometric jester crown */}
      <path
        d="M52 94C42 74 36 52 50 42C62 56 72 68 78 76L90 36L102 76C108 68 118 56 130 42C144 52 138 74 128 94Z"
        fill="#8B1E32"
        stroke="#C8A96A"
        strokeWidth="1.2"
      />
      {/* Mirrored lower reflection */}
      <path
        d="M52 98C42 118 36 140 50 150C62 136 72 124 78 116L90 156L102 116C108 124 118 136 130 150C144 140 138 118 128 98Z"
        fill="#171719"
        stroke="#C8A96A"
        strokeWidth="1.1"
      />
      {/* Crown bells / signal nodes */}
      <circle cx="50" cy="42" r="4" fill="#C8A96A" />
      <circle cx="90" cy="34" r="4.5" fill="#F5F0E6" stroke="#C8A96A" strokeWidth="1.2" />
      <circle cx="130" cy="42" r="4" fill="#C8A96A" />
      <circle cx="50" cy="150" r="4" fill="#C8A96A" />
      <circle cx="90" cy="158" r="4.5" fill="#F5F0E6" stroke="#C8A96A" strokeWidth="1.2" />
      <circle cx="130" cy="150" r="4" fill="#C8A96A" />

      {/* Center wildcard star */}
      <path
        d="M90 74L95.5 90.5L112 96L95.5 101.5L90 118L84.5 101.5L68 96L84.5 90.5L90 74Z"
        fill="#C8A96A"
        stroke="#0B0B0D"
        strokeWidth="1"
      />
      <circle cx="90" cy="96" r="4" fill="#0B0B0D" />
    </svg>
  );
}

export function ProjectArtwork({
  artworkId,
  edition,
}: {
  artworkId: ProjectCardData["artworkId"];
  edition: ProjectCardData["edition"];
}) {
  const strokePrimary = edition === "ivory" ? "#0B0B0D" : "#F5F0E6";
  const strokeAccent = "#C8A96A";
  const fillAccent = "#8B1E32";

  switch (artworkId) {
    case "tempo":
      return (
        <svg viewBox="0 0 220 140" className="w-full h-36" aria-hidden="true">
          <circle cx="110" cy="70" r="54" fill="none" stroke={strokeAccent} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="110" cy="70" r="44" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          {/* Clock dial ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={110 + Math.cos(rad) * 37}
                y1={70 + Math.sin(rad) * 37}
                x2={110 + Math.cos(rad) * 43}
                y2={70 + Math.sin(rad) * 43}
                stroke={strokePrimary}
                strokeWidth={i % 3 === 0 ? "1.6" : "0.8"}
              />
            );
          })}
          {/* Engraved hourglass inside dial */}
          <path
            d="M94 46H126L113 70L126 94H94L107 70Z"
            fill={fillAccent}
            fillOpacity="0.2"
            stroke={strokePrimary}
            strokeWidth="1.2"
          />
          <path d="M100 89H120L110 74Z" fill={fillAccent} />
          <circle cx="110" cy="70" r="3" fill={strokeAccent} />
          {/* Orbital time arc */}
          <path d="M36 70C36 32 70 16 110 16" fill="none" stroke={strokeAccent} strokeWidth="0.9" />
          <path d="M184 70C184 108 150 124 110 124" fill="none" stroke={strokeAccent} strokeWidth="0.9" />
        </svg>
      );

    case "electricity":
      return (
        <svg viewBox="0 0 220 140" className="w-full h-36" aria-hidden="true">
          {/* Analog kilowatt meter gauge */}
          <path d="M44 102A66 66 0 0 1 176 102" fill="none" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M56 102A54 54 0 0 1 164 102" fill="none" stroke={strokeAccent} strokeWidth="0.9" strokeDasharray="2 4" />
          {/* Sine wave grid */}
          <path
            d="M26 108Q48 86 70 108T114 108T158 108T196 108"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />
          {/* Lightning crystal core */}
          <polygon
            points="116,28 94,68 111,68 104,96 130,54 112,54"
            fill={fillAccent}
            stroke={strokeAccent}
            strokeWidth="1.1"
          />
          {/* Needle */}
          <line x1="110" y1="102" x2="144" y2="54" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="110" cy="102" r="5" fill={strokeAccent} />
          <rect x="82" y="114" width="56" height="14" rx="2" fill="none" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.6" />
          <text x="110" y="124" textAnchor="middle" fill={strokePrimary} fontSize="8" fontFamily="monospace">
            kWh · TARIFF
          </text>
        </svg>
      );

    case "scholarhub":
      return (
        <svg viewBox="0 0 220 140" className="w-full h-36" aria-hidden="true">
          {/* Orbital signal rings */}
          <ellipse cx="110" cy="70" rx="68" ry="30" fill="none" stroke={strokeAccent} strokeWidth="0.9" strokeDasharray="3 3" />
          <ellipse cx="110" cy="70" rx="48" ry="48" fill="none" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.45" />
          {/* Laurel arcs */}
          <path d="M56 96C42 74 48 44 74 30" fill="none" stroke={strokeAccent} strokeWidth="1.3" />
          <path d="M164 96C178 74 172 44 146 30" fill="none" stroke={strokeAccent} strokeWidth="1.3" />
          {/* Engraved paper plane / Telegram courier */}
          <polygon
            points="148,46 74,74 102,84 110,104 122,88 148,46"
            fill={fillAccent}
            fillOpacity="0.22"
            stroke={strokePrimary}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <line x1="102" y1="84" x2="148" y2="46" stroke={strokeAccent} strokeWidth="1.1" />
          {/* Signal dots */}
          <circle cx="166" cy="38" r="3" fill={strokeAccent} />
          <circle cx="52" cy="102" r="2.5" fill={fillAccent} />
        </svg>
      );

    case "aegis":
      return (
        <svg viewBox="0 0 220 140" className="w-full h-36" aria-hidden="true">
          {/* Network security radar */}
          <circle cx="110" cy="70" r="52" fill="none" stroke={strokeAccent} strokeWidth="0.8" strokeOpacity="0.45" />
          <circle cx="110" cy="70" r="34" fill="none" stroke={strokeAccent} strokeWidth="0.8" strokeDasharray="2 3" strokeOpacity="0.55" />
          {/* Hexagonal shield */}
          <path
            d="M110 26L144 42V74C144 96 128 112 110 120C92 112 76 96 76 74V42L110 26Z"
            fill={fillAccent}
            fillOpacity="0.24"
            stroke={strokePrimary}
            strokeWidth="1.4"
          />
          <path
            d="M110 38L133 49V73C133 88 122 100 110 106C98 100 87 88 87 73V49L110 38Z"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="0.9"
          />
          <circle cx="110" cy="68" r="6" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          <line x1="110" y1="74" x2="110" y2="88" stroke={strokeAccent} strokeWidth="1.6" />
          {/* Telemetry nodes */}
          <line x1="42" y1="70" x2="76" y2="70" stroke={strokeAccent} strokeWidth="0.9" />
          <line x1="144" y1="70" x2="178" y2="70" stroke={strokeAccent} strokeWidth="0.9" />
          <circle cx="42" cy="70" r="3" fill={strokeAccent} />
          <circle cx="178" cy="70" r="3" fill={strokeAccent} />
        </svg>
      );

    case "pcb-node":
      return (
        <svg viewBox="0 0 220 140" className="w-full h-36" aria-hidden="true">
          {/* PCB traces */}
          <path d="M28 46H74L84 56M28 70H74M28 94H74L84 84" fill="none" stroke={strokeAccent} strokeWidth="1.1" />
          <path d="M192 46H146L136 56M192 70H146M192 94H146L136 84" fill="none" stroke={strokeAccent} strokeWidth="1.1" />
          <path d="M110 16V44M110 96V124" fill="none" stroke={strokeAccent} strokeWidth="1.1" />
          {/* Solder pads */}
          {[
            [28, 46],
            [28, 70],
            [28, 94],
            [192, 46],
            [192, 70],
            [192, 94],
            [110, 16],
            [110, 124],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill="none" stroke={strokeAccent} strokeWidth="1.2" />
          ))}
          {/* Central IC chip */}
          <rect
            x="84"
            y="44"
            width="52"
            height="52"
            rx="4"
            fill={fillAccent}
            fillOpacity="0.2"
            stroke={strokePrimary}
            strokeWidth="1.4"
          />
          <rect x="93" y="53" width="34" height="34" rx="2" fill="none" stroke={strokeAccent} strokeWidth="0.9" />
          <circle cx="91" cy="51" r="2" fill={strokeAccent} />
          <text x="110" y="73" textAnchor="middle" fill={strokePrimary} fontSize="8.5" fontFamily="monospace" fontWeight="700">
            MCU
          </text>
        </svg>
      );
  }
}
