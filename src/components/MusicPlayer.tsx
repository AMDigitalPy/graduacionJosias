import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { AudioPlayerController } from '../hooks/useAudioPlayer';

interface MusicPlayerProps {
  audio: AudioPlayerController;
}

export function MusicPlayer({ audio }: MusicPlayerProps) {
  const [showVolume, setShowVolume] = useState(false);
  const { music } = EVENT_CONFIG;

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      aria-label="Control de música ambiental"
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <div className="gala-card flex items-center gap-2.5 rounded-full px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
        {/* Botón reproducir / pausar */}
        <button
          type="button"
          onClick={() => void audio.toggle()}
          aria-label={audio.isPlaying ? 'Pausar música ambiental' : 'Reproducir música ambiental'}
          title={audio.isPlaying ? 'Pausar música' : 'Reproducir música'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/60 bg-gradient-to-br from-[#e2c265] to-[#a97f21] text-[#070709] shadow-[0_0_18px_rgba(212,175,55,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3E5AB]"
        >
          {audio.isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>

        {/* Indicador visual del estado y título */}
        <div className="hidden pr-1 sm:block">
          <div className="flex items-center gap-2">
            <span className="max-w-[130px] truncate text-xs font-medium text-[#F5F2EB]">
              {music.title}
            </span>
            <EqualizerBars active={audio.isPlaying} />
          </div>
          <p className="text-[10px] tracking-[0.14em] text-[#A6A095] uppercase">
            {audio.hasError
              ? 'Audio no disponible'
              : audio.isPlaying
                ? 'Reproduciendo'
                : 'En pausa'}
          </p>
        </div>

        {/* Ecualizador compacto visible en móvil */}
        <div className="flex items-center sm:hidden">
          {audio.isPlaying ? (
            <EqualizerBars active />
          ) : (
            <Music2 className="h-3.5 w-3.5 text-[#D4AF37]/75" />
          )}
        </div>

        {/* Control de volumen desplegable */}
        <div className="relative flex items-center">
          <AnimatePresence>
            {showVolume && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 82 }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-center overflow-hidden pr-1"
              >
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audio.volume}
                  aria-label="Volumen de música ambiental"
                  onChange={(e) => audio.setVolume(Number(e.target.value))}
                  className="h-1 w-20 cursor-pointer accent-[#D4AF37]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setShowVolume((prev) => !prev)}
            aria-label="Ajustar volumen"
            aria-expanded={showVolume}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/12 hover:text-[#F3E5AB]"
          >
            {audio.volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </motion.aside>
  );
}

function EqualizerBars({ active }: { active: boolean }) {
  const heights = active
    ? [
        [4, 14, 6, 12, 4],
        [12, 5, 14, 7, 12],
        [6, 13, 4, 14, 6],
      ]
    : [[4], [4], [4]];

  return (
    <span aria-hidden="true" className="inline-flex h-4 items-end gap-[2.5px]">
      {heights.map((keyframes, idx) => (
        <motion.span
          key={idx}
          animate={{ height: keyframes }}
          transition={
            active
              ? {
                  duration: 1.1 + idx * 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
          className="w-[2.5px] rounded-full bg-gradient-to-t from-[#D4AF37] to-[#F3E5AB]"
          style={{ height: 4 }}
        />
      ))}
    </span>
  );
}
