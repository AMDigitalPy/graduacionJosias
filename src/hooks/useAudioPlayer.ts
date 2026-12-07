import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAudioPlayerOptions {
  src: string;
  fallbackSrc?: string;
  initialVolume?: number;
}

export interface AudioPlayerController {
  isPlaying: boolean;
  volume: number;
  hasError: boolean;
  isReady: boolean;
  isUsingFallback: boolean;
  play: () => Promise<boolean>;
  pause: () => void;
  toggle: () => Promise<void>;
  setVolume: (value: number) => void;
}

export function useAudioPlayer({
  src,
  fallbackSrc,
  initialVolume = 0.45,
}: UseAudioPlayerOptions): AudioPlayerController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const triedFallbackRef = useRef(false);
  const wantPlayRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(initialVolume);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  useEffect(() => {
    triedFallbackRef.current = false;
    setIsUsingFallback(false);

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = initialVolume;

    const handleCanPlay = () => {
      setIsReady(true);
      setHasError(false);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const handleError = () => {
      if (fallbackSrc && !triedFallbackRef.current) {
        triedFallbackRef.current = true;
        setIsUsingFallback(true);
        audio.src = fallbackSrc;
        audio.load();
        if (wantPlayRef.current) {
          void audio.play().catch(() => {
            setIsPlaying(false);
          });
        }
        return;
      }
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [src, fallbackSrc, initialVolume]);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  const play = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio) return false;
    wantPlayRef.current = true;
    try {
      setHasError(false);
      await audio.play();
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    wantPlayRef.current = false;
    if (!audio) return;
    audio.pause();
  }, []);

  const toggle = useCallback(async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }, [isPlaying, pause, play]);

  return {
    isPlaying,
    volume,
    hasError,
    isReady,
    isUsingFallback,
    play,
    pause,
    toggle,
    setVolume,
  };
}
