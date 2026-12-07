import { CheckCircle2, MessageCircle, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { InvitationPassInfo } from '../hooks/useInvitationPass';
import { buildWhatsAppUrl, type SavedRsvpRecord } from '../services/googleSheetsRsvp';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

interface RsvpSectionProps {
  passInfo: InvitationPassInfo;
  savedConfirmation: SavedRsvpRecord | null;
  onOpenModal: () => void;
}

export function RsvpSection({
  passInfo,
  savedConfirmation,
  onOpenModal,
}: RsvpSectionProps) {
  const { texts, rsvp } = EVENT_CONFIG;
  const hasWhatsApp = rsvp.whatsappNumber.replace(/[^\d]/g, '').length >= 8;

  return (
    <section
      id="confirmar"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="rsvp-heading"
    >
      {/* Halo radial sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_68%)] blur-2xl"
      />

      <SectionReveal className="relative mx-auto max-w-3xl">
        <div className="gala-card relative overflow-hidden rounded-sm px-7 py-12 text-center sm:px-14 sm:py-16">
          {/* Detalles geométricos en esquinas */}
          <span className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-[#D4AF37]/60" />
          <span className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[#D4AF37]/60" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#D4AF37]/60" />
          <span className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r border-b border-[#D4AF37]/60" />

          <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
            R.S.V.P.
          </p>
          <h2
            id="rsvp-heading"
            className="mt-3 font-editorial text-4xl font-medium text-gold-gradient sm:text-5xl"
          >
            {savedConfirmation ? '¡Asistencia Confirmada!' : texts.rsvpTitle}
          </h2>

          <GoldDivider variant="compact" className="my-6" />

          {savedConfirmation ? (
            <div className="mx-auto max-w-lg">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-5 py-2 text-xs tracking-[0.14em] text-[#F3E5AB] uppercase">
                <CheckCircle2 className="h-4 w-4 text-[#F3E5AB]" />
                <span>Ya registramos tu asistencia</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F2EB]/90">
                Participantes confirmados desde este dispositivo:
              </p>

              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {savedConfirmation.attendeeNames.map((name) => (
                  <li
                    key={name}
                    className="rounded-sm border border-[#D4AF37]/35 bg-[#0b0b10]/85 px-4 py-1.5 text-sm font-medium text-[#F3E5AB]"
                  >
                    {name}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs text-[#A6A095]">
                No es necesario volver a enviar el formulario. ¡Te esperamos para celebrar juntos!
              </p>

              <div className="mt-8 flex justify-center">
                <GoldButton variant="outline" onClick={onOpenModal}>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Ver mi confirmación</span>
                </GoldButton>
              </div>
            </div>
          ) : (
            <>
              {/* Cantidad de lugares reservados para esta invitación */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-5 py-2 text-xs tracking-[0.14em] text-[#F3E5AB] uppercase">
                <Users className="h-4 w-4 text-[#D4AF37]" />
                <span>
                  {passInfo.allowedGuests === 1
                    ? 'Hemos reservado 1 lugar para ti'
                    : `Hemos reservado hasta ${passInfo.allowedGuests} lugares para ti`}
                </span>
              </div>

              <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#F5F2EB]/85 sm:text-base">
                {texts.rsvpDescription}
              </p>

              <p className="mt-4 text-xs tracking-[0.14em] text-[#D4AF37]/85 uppercase">
                {texts.rsvpDeadlineNote}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4">
                <GoldButton size="lg" onClick={onOpenModal} className="min-w-[260px]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{texts.rsvpButtonLabel}</span>
                </GoldButton>

                {hasWhatsApp && (
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#A6A095] uppercase transition-colors hover:text-[#F3E5AB]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>¿Consultas? Escribir por WhatsApp</span>
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
