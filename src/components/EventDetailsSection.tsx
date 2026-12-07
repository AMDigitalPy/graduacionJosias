import { Building2, CalendarDays, Clock, MapPin, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

export function EventDetailsSection() {
  const { event } = EVENT_CONFIG;

  const items = [
    {
      icon: CalendarDays,
      label: 'Fecha',
      primary: event.dateDisplay,
      secondary: event.dayOfWeek,
    },
    {
      icon: Clock,
      label: 'Horario',
      primary: event.timeDisplay,
      secondary: 'Recepción puntual',
    },
    {
      icon: Building2,
      label: 'Salón',
      primary: event.venueName,
      secondary: event.venueNeighborhood,
    },
    {
      icon: MapPin,
      label: 'Dirección',
      primary: event.venueAddress,
      secondary: event.venueNeighborhood,
    },
    {
      icon: Sparkles,
      label: 'Dress Code',
      primary: event.dressCode,
      secondary: event.dressCodeDetails,
      wide: true,
    },
  ];

  return (
    <section
      id="detalles"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="details-heading"
    >
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="text-center">
          <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
            Detalles de la Velada
          </p>
          <h2
            id="details-heading"
            className="mt-3 font-editorial text-4xl font-medium text-[#F5F2EB] sm:text-5xl"
          >
            Información del Evento
          </h2>
          <GoldDivider className="my-7" />
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            // 2 arriba (3 cols c/u) + 2 en medio o distribución equilibrada 2-2-1 ancho completo
            const colSpanClass = item.wide
              ? 'sm:col-span-2 lg:col-span-6'
              : 'lg:col-span-3';

            return (
              <SectionReveal
                key={item.label}
                delay={idx * 0.08}
                className={colSpanClass}
              >
                <article
                  className={`gala-card group relative flex h-full flex-col items-center rounded-sm px-7 py-9 text-center transition-all duration-300 hover:-translate-y-1 ${
                    item.wide ? 'sm:flex-row sm:justify-center sm:gap-8 sm:text-left' : ''
                  }`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F3E5AB] shadow-[0_0_24px_rgba(212,175,55,0.14)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6 stroke-[1.5]" />
                  </div>

                  <div className={item.wide ? 'mt-5 sm:mt-0' : 'mt-5'}>
                    <p className="font-display text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
                      {item.label}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F5F2EB] sm:text-3xl">
                      {item.primary}
                    </h3>
                    <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#A6A095] sm:text-sm">
                      {item.secondary}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
