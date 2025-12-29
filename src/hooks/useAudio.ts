import { useCallback, useEffect, useRef, useState } from 'react';

// Sound effect URLs (free use sounds)
const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  levelUp: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  hover: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  complete: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
};

// Lofi background music
const LOFI_MUSIC_URL = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3';

export type SoundEffect = keyof typeof SOUND_URLS;

export const useAudio = () => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(0.3);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const soundRefs = useRef<Map<string, HTMLAudioElement>>(new Map());

  // Initialize music player
  useEffect(() => {
    musicRef.current = new Audio(LOFI_MUSIC_URL);
    musicRef.current.loop = true;
    musicRef.current.volume = volume * 0.5; // Music slightly quieter

    // Preload sound effects
    Object.entries(SOUND_URLS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.volume = volume;
      audio.preload = 'auto';
      soundRefs.current.set(key, audio);
    });

    return () => {
      musicRef.current?.pause();
      soundRefs.current.forEach(audio => audio.pause());
    };
  }, []);

  // Update volume
  useEffect(() => {
    if (musicRef.current) {
      musicRef.current.volume = volume * 0.5;
    }
    soundRefs.current.forEach(audio => {
      audio.volume = volume;
    });
  }, [volume]);

  const toggleMusic = useCallback(() => {
    if (!musicRef.current) return;

    if (isMusicPlaying) {
      musicRef.current.pause();
    } else {
      musicRef.current.play().catch(console.error);
    }
    setIsMusicPlaying(!isMusicPlaying);
  }, [isMusicPlaying]);

  const playSound = useCallback((sound: SoundEffect) => {
    if (!isSoundEnabled) return;

    const audio = soundRefs.current.get(sound);
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(console.error);
    }
  }, [isSoundEnabled]);

  const toggleSound = useCallback(() => {
    setIsSoundEnabled(!isSoundEnabled);
  }, [isSoundEnabled]);

  return {
    isMusicPlaying,
    isSoundEnabled,
    volume,
    setVolume,
    toggleMusic,
    toggleSound,
    playSound,
  };
};
