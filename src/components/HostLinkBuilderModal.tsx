import { useMemo, useState } from 'react';
import { Check, Copy, Link2, MessageCircle, Users, X } from 'lucide-react';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';

interface HostLinkBuilderModalProps {
  onClose: () => void;
}

const DEFAULT_MOTIVATIONAL_QUOTE =
  'Hoy cierro una etapa llena de aprendizajes, esfuerzo y sueños cumplidos, para comenzar un nuevo camino con el corazón lleno de gratitud. 🌟';

/**
 * Herramienta 100% frontend (sin backend ni base de datos) visible únicamente
 * cuando el organizador abre la web con `?organizador=1`.
 * Permite crear enlaces y mensajes personalizados por invitado para WhatsApp.
 */
export function HostLinkBuilderModal({ onClose }: HostLinkBuilderModalProps) {
  const [guestName, setGuestName] = useState('');
  const [passes, setPasses] = useState(2);
  const [quote, setQuote] = useState(DEFAULT_MOTIVATIONAL_QUOTE);
  const [copiedType, setCopiedType] = useState<'link' | 'message' | null>(null);

  const generatedUrl = useMemo(() => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('pases', String(passes));
    if (guestName.trim()) {
      url.searchParams.set('para', guestName.trim());
    }
    return url.toString();
  }, [guestName, passes]);

  const fullInviteMessage = useMemo(() => {
    const greeting = guestName.trim() ? `¡Hola ${guestName.trim()}!` : '¡Hola!';
    const passLabel =
      passes === 1 ? '🎟️ Válido 1 Persona' : `🎟️ Válido ${passes} Personas`;
    const cleanQuote = quote.trim() || DEFAULT_MOTIVATIONAL_QUOTE;

    return [
      greeting,
      '',
      'Quiero invitarte a celebrar ¡Mi Graduación! 🎓✨',
      '',
      cleanQuote,
      '',
      'Haz clic en el siguiente enlace para descubrir todos los detalles de este gran día:',
      generatedUrl,
      '',
      passLabel,
      '',
      '¡Te espero! 🩷',
    ].join('\n');
  }, [guestName, passes, quote, generatedUrl]);

  const whatsappShareUrl = useMemo(
    () => `https://wa.me/?text=${encodeURIComponent(fullInviteMessage)}`,
    [fullInviteMessage]
  );

  const handleCopy = async (text: string, type: 'link' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2200);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/88 px-4 py-8 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="host-builder-title"
    >
      <div className="gala-card relative my-auto w-full max-w-xl rounded-sm p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar generador de enlaces"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#111116] text-[#A6A095] transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-center">
          <p className="font-display text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
            Modo Organizador
          </p>
          <h2
            id="host-builder-title"
            className="mt-2 font-editorial text-3xl font-medium text-gold-gradient"
          >
            Generar Invitación por Persona
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#A6A095]">
            Define el nombre y los lugares de cada invitado. Funciona 100% desde el enlace, sin base
            de datos.
          </p>
        </div>

        <GoldDivider variant="compact" className="my-5" />

        <div className="space-y-4">
          <div>
            <label
              htmlFor="host-guest-name"
              className="mb-1.5 block text-[11px] tracking-[0.16em] text-[#A6A095] uppercase"
            >
              Nombre del invitado o familia
            </label>
            <input
              id="host-guest-name"
              type="text"
              placeholder="Ej. Familia Gómez o Tío Rubén"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full rounded-sm border border-[#D4AF37]/25 bg-[#121219] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#A6A095]/45 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-2 flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-[#A6A095] uppercase">
              <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
              Cantidad de personas invitadas
            </span>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPasses(num)}
                  className={`cursor-pointer rounded-sm border py-2 text-sm font-medium transition-all ${
                    passes === num
                      ? 'border-[#F3E5AB] bg-[#D4AF37] text-[#070709]'
                      : 'border-[#D4AF37]/30 bg-[#121219] text-[#F3E5AB] hover:border-[#D4AF37]'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="host-quote"
              className="mb-1.5 block text-[11px] tracking-[0.16em] text-[#A6A095] uppercase"
            >
              Frase motivadora del mensaje
            </label>
            <textarea
              id="host-quote"
              rows={2}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full resize-none rounded-sm border border-[#D4AF37]/25 bg-[#121219] px-3.5 py-2 text-xs leading-relaxed text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          {/* Vista previa del mensaje completo para WhatsApp */}
          <div className="rounded-sm border border-[#D4AF37]/25 bg-[#0b0b10] p-3.5">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
              <MessageCircle className="h-3.5 w-3.5" />
              Vista previa del mensaje
            </p>
            <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5F2EB]/90">
              {fullInviteMessage}
            </pre>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <GoldButton
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="flex-1"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enviar por WhatsApp</span>
            </GoldButton>

            <GoldButton
              onClick={() => void handleCopy(fullInviteMessage, 'message')}
              variant="outline"
              className="flex-1"
            >
              {copiedType === 'message' ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copiedType === 'message' ? '¡Mensaje copiado!' : 'Copiar mensaje'}</span>
            </GoldButton>
          </div>

          <button
            type="button"
            onClick={() => void handleCopy(generatedUrl, 'link')}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 pt-1 text-[11px] tracking-[0.14em] text-[#A6A095] uppercase transition-colors hover:text-[#F3E5AB]"
          >
            {copiedType === 'link' ? (
              <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
            ) : (
              <Link2 className="h-3.5 w-3.5 text-[#D4AF37]" />
            )}
            <span>{copiedType === 'link' ? '¡Solo enlace copiado!' : 'Copiar solo el enlace'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
