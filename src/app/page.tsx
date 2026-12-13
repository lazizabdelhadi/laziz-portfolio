import { AmbientDeckBackdrop } from "@/components/ui/AmbientDeckBackdrop";
import { DeckNavigation } from "@/components/ui/DeckNavigation";
import { SuitSectionDivider } from "@/components/ui/SectionHeader";
import { HeroAceOfSpades } from "@/components/sections/HeroAceOfSpades";
import { AboutKingOfHearts } from "@/components/sections/AboutKingOfHearts";
import { SkillsFourSuits } from "@/components/sections/SkillsFourSuits";
import { ProjectsDeck } from "@/components/sections/ProjectsDeck";
import { ExperienceJackOfClubs } from "@/components/sections/ExperienceJackOfClubs";
import { ContactJoker } from "@/components/sections/ContactJoker";
import { FooterColophon } from "@/components/sections/FooterColophon";

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      {/* Accessible Skip Link */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Skip to Ace of Spades
      </a>

      <AmbientDeckBackdrop />
      <DeckNavigation />

      <main className="relative z-10">
        <HeroAceOfSpades />
        <SuitSectionDivider suit="hearts" />
        <AboutKingOfHearts />
        <SuitSectionDivider suit="diamonds" />
        <SkillsFourSuits />
        <SuitSectionDivider suit="spades" />
        <ProjectsDeck />
        <SuitSectionDivider suit="clubs" />
        <ExperienceJackOfClubs />
        <SuitSectionDivider suit="spades" />
        <ContactJoker />
      </main>

      <FooterColophon />
    </div>
  );
}
