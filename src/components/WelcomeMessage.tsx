import { EVENT_CONFIG } from '../config/eventConfig';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

export function WelcomeMessage() {
  const { texts, graduate } = EVENT_CONFIG;

  return (
    <section
      id="mensaje"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="welcome-heading"
    >
      <SectionReveal className="mx-auto max-w-3xl text-center">
        <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
          {texts.welcomeTitle}
        </p>

        <GoldDivider className="my-6" />

        <div className="gala-card relative rounded-sm px-7 py-12 sm:px-14 sm:py-16">
          {/* Comillas decorativas sutiles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-6 font-editorial text-7xl leading-none text-[#D4AF37]/18 select-none sm:text-8xl"
          >
            “
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-1 font-editorial text-7xl leading-none text-[#D4AF37]/18 select-none sm:text-8xl"
          >
            ”
          </span>

          <h2 id="welcome-heading" className="sr-only">
            Mensaje de bienvenida
          </h2>

          <p className="relative z-10 font-editorial text-2xl leading-relaxed font-normal italic text-[#F5F2EB]/95 sm:text-3xl sm:leading-[1.55]">
            “{texts.welcomeMessage}”
          </p>

          <div className="mt-9 flex flex-col items-center">
            <span className="text-xs tracking-[0.22em] text-[#A6A095] uppercase">
              {texts.welcomeSignature}
            </span>
            <span className="mt-2 font-editorial text-3xl text-gold-gradient sm:text-4xl">
              {graduate.firstName}
            </span>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
