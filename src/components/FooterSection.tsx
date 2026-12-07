import { ArrowUp } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

export function FooterSection() {
  const { graduate, texts, event } = EVENT_CONFIG;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 border-t border-[#D4AF37]/20 bg-gradient-to-b from-transparent via-[#0b0b0f]/75 to-[#050507] px-5 pt-24 pb-28 sm:px-8 sm:pt-28">
      <SectionReveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Monograma en medallón */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#111116] shadow-[0_0_32px_rgba(212,175,55,0.16)]">
          <span className="font-display text-xl tracking-wider text-gold-gradient">
            {graduate.monogram}
          </span>
        </div>

        <GoldDivider className="my-8" />

        <p className="max-w-2xl font-editorial text-2xl leading-relaxed italic text-[#F5F2EB]/92 sm:text-3xl">
          “{texts.closingMessage}”
        </p>

        <h2 className="mt-8 font-editorial text-4xl font-medium text-gold-gradient sm:text-5xl">
          {graduate.fullName}
        </h2>

        <p className="mt-2 font-display text-xs tracking-[0.28em] text-[#A6A095] uppercase">
          {graduate.degreeTitle} · {event.dateDisplay}
        </p>

        <div className="mt-10">
          <GoldButton variant="outline" onClick={scrollToTop}>
            <ArrowUp className="h-4 w-4" />
            <span>Volver al inicio</span>
          </GoldButton>
        </div>

        <p className="mt-14 text-[11px] tracking-[0.2em] text-[#A6A095]/50 uppercase">
          Invitación Digital de Gala · Promoción {graduate.graduationYear}
        </p>
      </SectionReveal>
    </footer>
  );
}
