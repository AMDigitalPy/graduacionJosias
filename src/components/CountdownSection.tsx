import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { useCountdown } from '../hooks/useCountdown';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection() {
  const { event, texts } = EVENT_CONFIG;
  const countdown = useCountdown(event.dateISO);

  const units = [
    { label: 'Días', value: String(countdown.days).padStart(2, '0') },
    { label: 'Horas', value: padTwo(countdown.hours) },
    { label: 'Minutos', value: padTwo(countdown.minutes) },
    { label: 'Segundos', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="cuenta-regresiva"
      className="relative z-20 px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="countdown-heading"
    >
      {/* Iluminación dorada central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,transparent_70%)] blur-2xl"
      />

      <SectionReveal className="relative mx-auto max-w-4xl text-center">
        <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
          {texts.countdownTitle}
        </p>
        <h2
          id="countdown-heading"
          className="mt-3 font-editorial text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
        >
          {countdown.isFinished ? texts.countdownFinishedTitle : texts.countdownSubtitle}
        </h2>

        <GoldDivider variant="compact" className="my-7" />

        {countdown.isFinished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="gala-card mx-auto max-w-2xl rounded-sm px-8 py-12"
          >
            <Sparkles className="mx-auto h-9 w-9 text-[#F3E5AB]" />
            <p className="mt-5 font-editorial text-2xl italic text-gold-gradient sm:text-3xl">
              {texts.countdownFinishedMessage}
            </p>
          </motion.div>
        ) : (
          <div
            role="timer"
            aria-live="off"
            aria-label={`Faltan ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos`}
            className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="gala-card relative flex flex-col items-center justify-center rounded-sm px-4 py-7 transition-transform duration-300 hover:-translate-y-1 sm:py-9"
              >
                <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#D4AF37]/45" />
                <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[#D4AF37]/45" />

                <div className="relative h-14 overflow-hidden sm:h-16">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="block font-editorial text-5xl leading-none font-medium tabular-nums text-gold-gradient sm:text-6xl"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="mt-3 font-display text-[11px] tracking-[0.26em] text-[#A6A095] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
