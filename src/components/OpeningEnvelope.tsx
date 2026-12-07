import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { InvitationPassInfo } from '../hooks/useInvitationPass';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';

interface OpeningEnvelopeProps {
  passInfo: InvitationPassInfo;
  onOpenComplete: () => void;
  onUserInteractionOpen: () => void;
}

export function OpeningEnvelope({
  passInfo,
  onOpenComplete,
  onUserInteractionOpen,
}: OpeningEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onUserInteractionOpen();

    window.setTimeout(() => {
      onOpenComplete();
    }, 1050);
  };

  const passBadgeText =
    passInfo.allowedGuests === 1
      ? 'Pase válido para 1 persona'
      : `Válido para ${passInfo.allowedGuests} personas`;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-hidden bg-[#070709] px-5 py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Apertura de invitación de graduación"
    >
      {/* Halo dorado atmosférico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.16),transparent_62%)]"
      />

      {/* Marco geométrico exterior sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#D4AF37]/15 sm:inset-8"
      >
        <span className="absolute -top-px -left-px h-5 w-5 border-t border-l border-[#D4AF37]/70" />
        <span className="absolute -top-px -right-px h-5 w-5 border-t border-r border-[#D4AF37]/70" />
        <span className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-[#D4AF37]/70" />
        <span className="absolute -right-px -bottom-px h-5 w-5 border-r border-b border-[#D4AF37]/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-lg flex-col items-center text-center"
      >
        {/* Sobre de gala interactivo */}
        <div className="relative mb-9 w-full max-w-[380px] [perspective:1400px]">
          <motion.div
            animate={isOpening ? { y: 12, opacity: 0.92 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleOpen}
            className="group relative mx-auto aspect-[16/10.5] w-full cursor-pointer select-none"
          >
            {/* Base del sobre negro mate */}
            <div className="absolute inset-0 rounded-sm border border-[#D4AF37]/45 bg-gradient-to-br from-[#16161d] via-[#0e0e13] to-[#09090d] shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(212,175,55,0.12)]" />

            {/* Tarjeta interior que se desliza hacia arriba al abrir */}
            <motion.div
              initial={{ y: 0, opacity: 0.85 }}
              animate={
                isOpening
                  ? { y: -74, opacity: 1, scale: 1.02 }
                  : { y: 0, opacity: 0.92, scale: 1 }
              }
              transition={{
                duration: 0.85,
                delay: isOpening ? 0.16 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-[2px] border border-[#D4AF37]/50 bg-gradient-to-b from-[#17161d] to-[#0e0e14] p-4 shadow-inner"
            >
              <span className="font-display text-[10px] tracking-[0.34em] text-[#D4AF37]/85 uppercase">
                {EVENT_CONFIG.graduate.graduationYear}
              </span>
              <span className="mt-1.5 font-editorial text-xl italic text-[#F3E5AB] sm:text-2xl">
                {EVENT_CONFIG.graduate.fullName}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.22em] text-[#A6A095] uppercase">
                {EVENT_CONFIG.event.dateDisplay}
              </span>
            </motion.div>

            {/* Pliegues inferiores y laterales del sobre */}
            <svg
              viewBox="0 0 380 250"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polygon
                points="0,0 190,132 0,250"
                fill="url(#sideLeftGrad)"
                stroke="rgba(212,175,55,0.22)"
                strokeWidth="1"
              />
              <polygon
                points="380,0 190,132 380,250"
                fill="url(#sideRightGrad)"
                stroke="rgba(212,175,55,0.22)"
                strokeWidth="1"
              />
              <polygon
                points="0,250 190,118 380,250"
                fill="url(#bottomGrad)"
                stroke="rgba(212,175,55,0.34)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="sideLeftGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#14141b" />
                  <stop offset="100%" stopColor="#0c0c11" />
                </linearGradient>
                <linearGradient id="sideRightGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14141b" />
                  <stop offset="100%" stopColor="#0c0c11" />
                </linearGradient>
                <linearGradient id="bottomGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#1a1922" />
                  <stop offset="100%" stopColor="#0d0d12" />
                </linearGradient>
              </defs>
            </svg>

            {/* Solapa superior animada en 3D */}
            <motion.div
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              animate={isOpening ? { rotateX: -175 } : { rotateX: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
            >
              <svg
                viewBox="0 0 380 145"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]"
              >
                <polygon
                  points="0,0 380,0 190,138"
                  fill="url(#flapGrad)"
                  stroke="rgba(212,175,55,0.52)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="flapGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#1a1921" />
                    <stop offset="100%" stopColor="#0d0d12" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Sello de lacre dorado con monograma */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.72, opacity: 0, y: -14 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.35 }}
              className="absolute top-[52%] left-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3E5AB]/80 bg-gradient-to-br from-[#e7ca6f] via-[#c79a2b] to-[#846218] shadow-[0_8px_24px_rgba(0,0,0,0.7),0_0_22px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105"
            >
              <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#0b0a0d]/35">
                <span className="font-display text-lg font-semibold tracking-wider text-[#0c0b0e]">
                  {EVENT_CONFIG.graduate.monogram}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Textos de apertura */}
        <motion.div
          animate={isOpening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center"
        >
          <p className="font-display text-[11px] tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
            {EVENT_CONFIG.texts.openingSubtitle}
          </p>

          <h1 className="mt-4 font-editorial text-4xl font-medium tracking-wide text-gold-gradient sm:text-5xl">
            {EVENT_CONFIG.graduate.fullName}
          </h1>

          {(passInfo.guestLabel || passInfo.hasExplicitLimit) && (
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#111116]/80 px-4 py-1.5 text-[11px] tracking-[0.16em] text-[#F3E5AB] uppercase">
              <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
              {passInfo.guestLabel && <span>Para: {passInfo.guestLabel}</span>}
              {passInfo.guestLabel && passInfo.hasExplicitLimit && (
                <span className="text-[#D4AF37]/60">·</span>
              )}
              {passInfo.hasExplicitLimit && <span>{passBadgeText}</span>}
            </div>
          )}

          <GoldDivider variant="compact" className="my-5" />

          <p className="max-w-md font-editorial text-xl italic text-[#F5F2EB]/90 sm:text-2xl">
            “{EVENT_CONFIG.texts.openingMessage}”
          </p>

          <div className="mt-8">
            <GoldButton
              size="lg"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label={EVENT_CONFIG.texts.openingButtonLabel}
            >
              <Sparkles className="h-4 w-4" />
              <span>{EVENT_CONFIG.texts.openingButtonLabel}</span>
            </GoldButton>
          </div>

          <p className="mt-4 text-[11px] tracking-[0.18em] text-[#A6A095]/75 uppercase">
            Toca el sobre o el botón para ingresar
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
