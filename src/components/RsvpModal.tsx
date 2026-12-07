import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  MessageCircle,
  Plus,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { InvitationPassInfo } from '../hooks/useInvitationPass';
import {
  buildWhatsAppUrl,
  normalizePersonName,
  saveConfirmation,
  submitRsvpToGoogleSheet,
  type RsvpAttendee,
  type RsvpSubmissionResult,
  type SavedRsvpRecord,
} from '../services/googleSheetsRsvp';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';

interface RsvpModalProps {
  isOpen: boolean;
  passInfo: InvitationPassInfo;
  savedConfirmation: SavedRsvpRecord | null;
  onConfirmed: (record: SavedRsvpRecord) => void;
  onClose: () => void;
}

const createEmptyAttendee = (): RsvpAttendee => ({ firstName: '', lastName: '' });

export function RsvpModal({
  isOpen,
  passInfo,
  savedConfirmation,
  onConfirmed,
  onClose,
}: RsvpModalProps) {
  const { rsvp, graduate } = EVENT_CONFIG;
  const maxAllowed = passInfo.allowedGuests;

  const [attendees, setAttendees] = useState<RsvpAttendee[]>([createEmptyAttendee()]);
  const [message, setMessage] = useState(rsvp.confirmationMessage);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDuplicateNotice, setIsDuplicateNotice] = useState(false);
  const [result, setResult] = useState<RsvpSubmissionResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
    window.setTimeout(() => {
      setError(null);
      setIsDuplicateNotice(false);
    }, 300);
  };

  const handleAttendeeChange = (
    index: number,
    field: keyof RsvpAttendee,
    value: string
  ) => {
    setAttendees((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
    if (error) {
      setError(null);
      setIsDuplicateNotice(false);
    }
  };

  const handleAddAttendee = () => {
    if (attendees.length >= maxAllowed) return;
    setAttendees((prev) => [...prev, createEmptyAttendee()]);
  };

  const handleRemoveAttendee = (index: number) => {
    if (attendees.length <= 1) return;
    setAttendees((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsDuplicateNotice(false);

    const hasIncomplete = attendees.some(
      (person) => !person.firstName.trim() || !person.lastName.trim()
    );

    if (hasIncomplete) {
      setError('Por favor, completa el nombre y apellido de cada participante.');
      return;
    }

    // Validación en frontend: evita repetir la misma persona dentro del mismo formulario
    const seen = new Set<string>();
    for (const person of attendees) {
      const normalized = normalizePersonName(person.firstName, person.lastName);
      if (seen.has(normalized)) {
        setIsDuplicateNotice(true);
        setError(
          `Ingresaste a "${person.firstName.trim()} ${person.lastName.trim()}" más de una vez. Quita el registro repetido antes de enviar.`
        );
        return;
      }
      seen.add(normalized);
    }

    setIsSubmitting(true);
    const submission = await submitRsvpToGoogleSheet({
      attendees,
      message,
      allowedGuests: maxAllowed,
      guestLabel: passInfo.guestLabel,
    });
    setIsSubmitting(false);

    if (!submission.ok) {
      setIsDuplicateNotice(submission.status === 'duplicate');
      setError(
        submission.errorMessage ??
          'Ocurrió un inconveniente al registrar tu asistencia. Intenta nuevamente.'
      );
      return;
    }

    const record: SavedRsvpRecord = {
      attendeeNames:
        submission.addedNames.length > 0
          ? submission.addedNames
          : attendees.map((p) => `${p.firstName.trim()} ${p.lastName.trim()}`),
      confirmedAt: new Date().toISOString(),
      message: message.trim(),
    };

    saveConfirmation(record);
    onConfirmed(record);
    setResult(submission);
  };

  const hasWhatsApp = rsvp.whatsappNumber.replace(/[^\d]/g, '').length >= 8;
  const showReceipt = Boolean(result?.ok || savedConfirmation);
  const confirmedNames =
    result?.ok && result.addedNames.length > 0
      ? result.addedNames
      : (savedConfirmation?.attendeeNames ?? []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/82 px-4 py-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="gala-card relative my-auto w-full max-w-xl rounded-sm p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              aria-label="Cerrar formulario de confirmación"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#111116] text-[#A6A095] transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB] disabled:opacity-40"
            >
              <X className="h-4 w-4" />
            </button>

            {showReceipt ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F3E5AB] shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <h3
                  id="rsvp-modal-title"
                  className="mt-6 font-editorial text-3xl font-medium text-gold-gradient sm:text-4xl"
                >
                  ¡Asistencia Confirmada!
                </h3>

                <GoldDivider variant="compact" className="my-5" />

                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#F5F2EB]/90">
                  Ya registramos tu asistencia para la fiesta de graduación de{' '}
                  <strong className="font-semibold text-[#F3E5AB]">{graduate.firstName}</strong>.
                  ¡Será un honor celebrar juntos!
                </p>

                {confirmedNames.length > 0 && (
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {confirmedNames.map((name) => (
                      <li
                        key={name}
                        className="rounded-sm border border-[#D4AF37]/35 bg-[#0b0b10] px-4 py-1.5 text-sm text-[#F3E5AB]"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                )}

                {result?.status === 'partial' && result.duplicateNames.length > 0 && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-3 text-left text-xs leading-relaxed text-[#F3E5AB]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>
                      Nota: <strong>{result.duplicateNames.join(', ')}</strong> ya figuraba
                      confirmado anteriormente, así que no se duplicó en la lista.
                    </span>
                  </div>
                )}

                <p className="mt-5 text-xs text-[#A6A095]">
                  Tu confirmación ya quedó guardada; no es necesario enviarla nuevamente.
                </p>

                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <GoldButton onClick={handleClose} variant="primary">
                    Volver a la invitación
                  </GoldButton>

                  {hasWhatsApp && (
                    <GoldButton
                      href={buildWhatsAppUrl(savedConfirmation?.message ?? message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enviar saludo</span>
                    </GoldButton>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="text-center">
                  <p className="font-display text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase">
                    Registro de Asistentes
                  </p>
                  <h3
                    id="rsvp-modal-title"
                    className="mt-2 font-editorial text-3xl font-medium text-gold-gradient sm:text-4xl"
                  >
                    Confirmar Asistencia
                  </h3>

                  {/* Contador claro del cupo asignado */}
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] tracking-[0.14em] text-[#F3E5AB] uppercase">
                    <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>
                      {maxAllowed === 1
                        ? 'Invitación personal (1 lugar)'
                        : `Cargados: ${attendees.length} de ${maxAllowed} lugares`}
                    </span>
                  </div>
                </div>

                <GoldDivider variant="compact" className="my-5" />

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="max-h-[38vh] space-y-3.5 overflow-y-auto pr-1">
                    {attendees.map((person, index) => (
                      <div
                        key={index}
                        className="rounded-sm border border-[#D4AF37]/20 bg-[#0b0b10]/90 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#D4AF37] uppercase">
                            <UserPlus className="h-3.5 w-3.5" />
                            {index === 0 ? 'Invitado principal' : `Acompañante ${index}`}
                          </span>
                          {attendees.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveAttendee(index)}
                              aria-label={`Quitar acompañante ${index}`}
                              className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[#A6A095] transition-colors hover:text-red-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Quitar</span>
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`firstName-${index}`}
                              className="mb-1.5 block text-[11px] tracking-[0.16em] text-[#A6A095] uppercase"
                            >
                              Nombre *
                            </label>
                            <input
                              id={`firstName-${index}`}
                              type="text"
                              required
                              autoComplete="given-name"
                              placeholder="Ej. Carlos"
                              value={person.firstName}
                              onChange={(e) =>
                                handleAttendeeChange(index, 'firstName', e.target.value)
                              }
                              className="w-full rounded-sm border border-[#D4AF37]/25 bg-[#121219] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#A6A095]/45 transition-colors focus:border-[#D4AF37] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`lastName-${index}`}
                              className="mb-1.5 block text-[11px] tracking-[0.16em] text-[#A6A095] uppercase"
                            >
                              Apellido *
                            </label>
                            <input
                              id={`lastName-${index}`}
                              type="text"
                              required
                              autoComplete="family-name"
                              placeholder="Ej. Benítez"
                              value={person.lastName}
                              onChange={(e) =>
                                handleAttendeeChange(index, 'lastName', e.target.value)
                              }
                              className="w-full rounded-sm border border-[#D4AF37]/25 bg-[#121219] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#A6A095]/45 transition-colors focus:border-[#D4AF37] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {maxAllowed > 1 && attendees.length < maxAllowed && (
                    <button
                      type="button"
                      onClick={handleAddAttendee}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-[#D4AF37]/40 py-2.5 text-xs tracking-[0.18em] text-[#F3E5AB] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/8"
                    >
                      <Plus className="h-4 w-4" />
                      <span>
                        Agregar acompañante ({maxAllowed - attendees.length}{' '}
                        {maxAllowed - attendees.length === 1 ? 'lugar libre' : 'lugares libres'})
                      </span>
                    </button>
                  )}

                  {maxAllowed > 1 && attendees.length >= maxAllowed && (
                    <p className="text-center text-[11px] tracking-[0.12em] text-[#D4AF37]/85">
                      Completaste el cupo máximo de {maxAllowed} personas para esta invitación.
                    </p>
                  )}

                  {/* Mensaje sugerido editable */}
                  <div>
                    <label
                      htmlFor="rsvp-message"
                      className="mb-1.5 block text-[11px] tracking-[0.16em] text-[#A6A095] uppercase"
                    >
                      Mensaje para {graduate.firstName} (opcional)
                    </label>
                    <textarea
                      id="rsvp-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-sm border border-[#D4AF37]/25 bg-[#121219] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F2EB] placeholder-[#A6A095]/45 transition-colors focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className={`flex items-start gap-2.5 rounded-sm border px-3.5 py-2.5 text-xs leading-relaxed ${
                        isDuplicateNotice
                          ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#F3E5AB]'
                          : 'border-red-400/35 bg-red-950/35 text-red-200'
                      }`}
                    >
                      {isDuplicateNotice ? (
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                      )}
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <GoldButton
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Verificando y registrando...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          <span>Enviar confirmación</span>
                        </>
                      )}
                    </GoldButton>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
