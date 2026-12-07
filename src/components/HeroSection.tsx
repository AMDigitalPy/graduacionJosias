import { motion } from 'framer-motion';
import { Calendar, ChevronDown, GraduationCap, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { InvitationPassInfo } from '../hooks/useInvitationPass';
import { GoldDivider } from './ui/GoldDivider';

interface HeroSectionProps {
  passInfo: InvitationPassInfo;
}

export function HeroSection({ passInfo }: HeroSectionProps) {
  const { graduate, event, texts } = EVENT_CONFIG;

  return (
    <section
      id="inicio"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 pt-16 pb-20 sm:px-8 lg:px-12"
    >
      {/* Halo dorado superior sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.13)_0%,transparent_68%)] blur-2xl"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Columna de fotografía destacada */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Marco geométrico desplazado */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 translate-x-2.5 translate-y-2.5 border border-[#D4AF37]/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 border border-[#D4AF37]/50"
            />

            {/* Esquinas doradas */}
            <span className="pointer-events-none absolute -top-2.5 -left-2.5 h-6 w-6 border-t-2 border-l-2 border-[#F3E5AB]" />
            <span className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-6 w-6 border-r-2 border-b-2 border-[#F3E5AB]" />

            <div className="relative aspect-[3/4] overflow-hidden bg-[#111116] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
              <img
                src={graduate.heroPhoto}
                alt={graduate.heroPhotoAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out hover:scale-[1.03]"
              />
              {/* Viñeta sutil inferior para integrar con el fondo y mantener legibilidad */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070709]/92 via-[#070709]/55 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between border-t border-[#D4AF37]/35 pt-3 text-[10px] tracking-[0.26em] text-[#F3E5AB]/90 uppercase">
                <span>Promoción {graduate.graduationYear}</span>
                <span className="font-display">{graduate.monogram}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Columna editorial principal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#111116]/75 px-4 py-1.5 backdrop-blur-sm">
            <GraduationCap className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="text-[11px] font-medium tracking-[0.24em] text-[#F3E5AB] uppercase">
              {texts.heroEyebrow}
            </span>
          </div>

          <h1 className="mt-7 font-editorial text-5xl leading-[1.04] font-medium tracking-tight text-gold-gradient sm:text-6xl xl:text-7xl">
            {graduate.fullName}
          </h1>

          <GoldDivider variant="compact" className="my-6 lg:justify-start" />

          <div className="space-y-2">
            <p className="font-display text-lg tracking-[0.24em] text-[#F3E5AB] uppercase sm:text-xl">
              {graduate.degreeTitle}
            </p>
            <p className="text-sm font-light tracking-[0.14em] text-[#F5F2EB]/85 uppercase sm:text-base">
              {graduate.career}
            </p>
            <p className="text-xs tracking-[0.12em] text-[#A6A095]">
              {graduate.institution}
            </p>
          </div>

          {/* Tarjeta destacada de fecha */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 border border-[#D4AF37]/40 bg-[#111116]/75 px-6 py-3.5 backdrop-blur-md lg:justify-start">
            <Calendar className="h-4 w-4 text-[#D4AF37]" />
            <span className="font-display text-xs tracking-[0.24em] text-[#F3E5AB] uppercase sm:text-sm">
              {event.dayOfWeek} · {event.dateDisplay}
            </span>
            <span className="hidden h-3.5 w-px bg-[#D4AF37]/40 sm:inline-block" />
            <span className="text-xs tracking-[0.2em] text-[#F5F2EB]/85 uppercase">
              {event.timeDisplay}
            </span>
          </div>

          {/* Insignia de cupo asignado al invitado (100% frontend vía URL) */}
          {(passInfo.hasExplicitLimit || passInfo.guestLabel) && (
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/30 bg-[#D4AF37]/8 px-4 py-2 text-xs text-[#F3E5AB] lg:justify-start">
              <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
              {passInfo.guestLabel && (
                <span>
                  Invitación para <strong className="font-semibold">{passInfo.guestLabel}</strong>
                </span>
              )}
              {passInfo.guestLabel && passInfo.hasExplicitLimit && (
                <span className="text-[#D4AF37]/60">·</span>
              )}
              {passInfo.hasExplicitLimit && (
                <span>
                  {passInfo.allowedGuests === 1
                    ? 'Válida para 1 persona'
                    : `Válida para ${passInfo.allowedGuests} personas`}
                </span>
              )}
            </div>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#confirmar"
              className="gold-shimmer-btn inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase"
            >
              {texts.rsvpButtonLabel}
            </a>
            <a
              href="#detalles"
              className="inline-flex items-center justify-center rounded-sm border border-[#D4AF37]/45 px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F3E5AB] uppercase transition-all duration-300 hover:border-[#F3E5AB] hover:bg-[#D4AF37]/10"
            >
              Ver detalles
            </a>
          </div>
        </motion.div>
      </div>

      {/* Indicador sutil de scroll */}
      <motion.a
        href="#mensaje"
        aria-label="Desplazarse al mensaje de bienvenida"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.1, duration: 0.8 },
          y: { delay: 1.4, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[#D4AF37]/80 transition-colors hover:text-[#F3E5AB]"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Descubrir</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
