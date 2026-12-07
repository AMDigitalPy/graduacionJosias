import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EVENT_CONFIG } from './config/eventConfig';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useInvitationPass } from './hooks/useInvitationPass';
import { getSavedConfirmation, type SavedRsvpRecord } from './services/googleSheetsRsvp';
import { GoldParticles } from './components/ui/GoldParticles';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { HeroSection } from './components/HeroSection';
import { WelcomeMessage } from './components/WelcomeMessage';
import { CountdownSection } from './components/CountdownSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { LocationSection } from './components/LocationSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { RsvpModal } from './components/RsvpModal';
import { HostLinkBuilderModal } from './components/HostLinkBuilderModal';
import { MusicPlayer } from './components/MusicPlayer';
import { FooterSection } from './components/FooterSection';

export function App() {
  const passInfo = useInvitationPass();
  const [hasEntered, setHasEntered] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [showHostTool, setShowHostTool] = useState(passInfo.isHostToolOpen);
  const [savedConfirmation, setSavedConfirmation] = useState<SavedRsvpRecord | null>(() =>
    getSavedConfirmation()
  );

  const audio = useAudioPlayer({
    src: EVENT_CONFIG.music.src,
    fallbackSrc: EVENT_CONFIG.music.fallbackSrc,
    initialVolume: EVENT_CONFIG.music.defaultVolume,
  });

  useEffect(() => {
    document.title = `Invitación de Graduación — ${EVENT_CONFIG.graduate.fullName}`;
  }, []);

  const handleOpeningClick = () => {
    // Reproducción iniciada únicamente tras interacción explícita del usuario
    void audio.play();
  };

  return (
    <div className="relative min-h-dvh bg-[#070709] text-[#F5F2EB]">
      {/* Partículas doradas sutiles */}
      <GoldParticles />

      {/* Herramienta opcional del organizador (?organizador=1) */}
      {showHostTool && (
        <HostLinkBuilderModal onClose={() => setShowHostTool(false)} />
      )}

      {/* A. Pantalla de apertura con sobre elegante */}
      <AnimatePresence>
        {!hasEntered && (
          <OpeningEnvelope
            passInfo={passInfo}
            onUserInteractionOpen={handleOpeningClick}
            onOpenComplete={() => setHasEntered(true)}
          />
        )}
      </AnimatePresence>

      {/* Experiencia principal de la invitación */}
      {hasEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Barra superior minimalista para navegación rápida */}
          <header className="sticky top-0 z-30 border-b border-[#D4AF37]/15 bg-[#070709]/75 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
              <a
                href="#inicio"
                className="font-display text-sm tracking-[0.28em] text-gold-gradient uppercase"
              >
                {EVENT_CONFIG.graduate.monogram} · {EVENT_CONFIG.graduate.graduationYear}
              </a>

              <nav
                aria-label="Secciones de la invitación"
                className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.2em] text-[#A6A095] uppercase md:flex"
              >
                <a href="#mensaje" className="transition-colors hover:text-[#F3E5AB]">
                  Mensaje
                </a>
                <a href="#cuenta-regresiva" className="transition-colors hover:text-[#F3E5AB]">
                  Cuenta Regresiva
                </a>
                <a href="#detalles" className="transition-colors hover:text-[#F3E5AB]">
                  Detalles
                </a>
                <a href="#ubicacion" className="transition-colors hover:text-[#F3E5AB]">
                  Ubicación
                </a>
                {EVENT_CONFIG.galleryPhotos.length > 0 && (
                  <a href="#galeria" className="transition-colors hover:text-[#F3E5AB]">
                    Galería
                  </a>
                )}
              </nav>

              <button
                type="button"
                onClick={() => setIsRsvpOpen(true)}
                className="cursor-pointer rounded-sm border border-[#D4AF37]/50 bg-[#D4AF37]/12 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#F3E5AB] uppercase transition-all hover:border-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                {savedConfirmation ? 'Confirmado' : 'Confirmar'}
              </button>
            </div>
          </header>

          <main>
            {/* B. Portada principal */}
            <HeroSection passInfo={passInfo} />

            {/* C. Mensaje de bienvenida */}
            <WelcomeMessage />

            {/* D. Cuenta regresiva */}
            <CountdownSection />

            {/* E. Información del evento */}
            <EventDetailsSection />

            {/* F. Ubicación y mapa */}
            <LocationSection />

            {/* G. Galería opcional (oculta cuando galleryPhotos está vacío) */}
            <GallerySection />

            {/* H. Confirmación de asistencia a través de Google Sheets */}
            <RsvpSection
              passInfo={passInfo}
              savedConfirmation={savedConfirmation}
              onOpenModal={() => setIsRsvpOpen(true)}
            />
          </main>

          {/* J. Sección final */}
          <FooterSection />

          {/* Modal de confirmación de asistencia */}
          <RsvpModal
            isOpen={isRsvpOpen}
            passInfo={passInfo}
            savedConfirmation={savedConfirmation}
            onConfirmed={setSavedConfirmation}
            onClose={() => setIsRsvpOpen(false)}
          />

          {/* I. Reproductor de música ambiental persistente */}
          <MusicPlayer audio={audio} />
        </motion.div>
      )}
    </div>
  );
}

export default App;
