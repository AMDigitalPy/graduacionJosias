import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { EVENT_CONFIG, type GalleryPhoto } from '../config/eventConfig';
import { GoldDivider } from './ui/GoldDivider';
import { SectionReveal } from './ui/SectionReveal';

export function GallerySection() {
  const photos = EVENT_CONFIG.galleryPhotos;
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <section
      id="galeria"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="text-center">
          <p className="font-display text-xs tracking-[0.32em] text-[#D4AF37] uppercase">
            Atmósfera de Gala
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-editorial text-4xl font-medium text-[#F5F2EB] sm:text-5xl"
          >
            Instantes para Celebrar
          </h2>
          <GoldDivider className="my-7" />
        </SectionReveal>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            photos.length === 1
              ? 'mx-auto max-w-2xl'
              : photos.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {photos.map((photo, index) => (
            <SectionReveal key={photo.src} delay={index * 0.1}>
              <button
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="gala-card group relative block w-full cursor-pointer overflow-hidden rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111116]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                  <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#070709]/70 text-[#F3E5AB] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  {photo.caption && (
                    <div className="absolute right-0 bottom-0 left-0 p-5">
                      <p className="font-editorial text-xl italic text-[#F3E5AB]">
                        {photo.caption}
                      </p>
                    </div>
                  )}
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-sm border border-[#D4AF37]/40 bg-[#0b0b0f] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Cerrar vista ampliada"
                className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#070709]/80 text-[#F3E5AB] transition-colors hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[78vh] w-full object-contain"
              />
              {selectedPhoto.caption && (
                <div className="border-t border-[#D4AF37]/20 px-6 py-4 text-center">
                  <p className="font-editorial text-xl italic text-[#F3E5AB]">
                    {selectedPhoto.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
