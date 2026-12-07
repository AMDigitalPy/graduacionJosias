import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { GoldButton } from './ui/GoldButton';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

export function LocationSection() {
  const { event, location } = EVENT_CONFIG;

  return (
    <section
      id="ubicacion"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="text-center">
          <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
            Cómo Llegar
          </p>
          <h2
            id="location-heading"
            className="mt-3 font-editorial text-4xl font-medium text-[#F5F2EB] sm:text-5xl"
          >
            Ubicación del Salón
          </h2>
          <GoldDivider className="my-7" />
        </SectionReveal>

        <SectionReveal delay={0.1} className="mt-10">
          <div className="gala-card overflow-hidden rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Mapa interactivo de Google Maps */}
              <div className="relative min-h-[320px] border-b border-[#D4AF37]/25 bg-[#0e0e13] lg:col-span-7 lg:min-h-[400px] lg:border-r lg:border-b-0">
                <iframe
                  title={`Mapa de ubicación: ${event.venueName}`}
                  src={location.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="map-luxury-filter h-full min-h-[320px] w-full border-0 lg:min-h-[400px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D4AF37]/20"
                />
              </div>

              {/* Panel de información y accesos directos */}
              <div className="flex flex-col justify-center p-8 text-center sm:p-10 lg:col-span-5 lg:text-left">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F3E5AB] lg:mx-0">
                  <MapPin className="h-5 w-5 stroke-[1.6]" />
                </div>

                <p className="mt-6 font-display text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
                  Establecimiento
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-medium text-[#F5F2EB]">
                  {event.venueName}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/85">
                  {event.venueAddress}
                </p>
                <p className="mt-1 text-xs tracking-wide text-[#A6A095]">
                  {event.venueNeighborhood}
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <GoldButton
                    href={location.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Cómo llegar</span>
                  </GoldButton>

                  <GoldButton
                    href={location.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    className="w-full"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Abrir en Google Maps</span>
                  </GoldButton>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
