"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type MusicPlayerProps = {
  src: string | null;
  title?: string | null;
  playing: boolean;
};

const TARGET_VOLUME = 0.55;
const FADE_IN_MS = 3800;
const FADE_OUT_MS = 500;

function fadeVolume(
  audio: HTMLAudioElement,
  from: number,
  to: number,
  duration: number,
  signal: { cancelled: boolean },
) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    audio.volume = Math.min(1, Math.max(0, from));
    const tick = (now: number) => {
      if (signal.cancelled) {
        resolve();
        return;
      }
      const progress = Math.min(1, (now - start) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        resolve();
      }
    };
    requestAnimationFrame(tick);
  });
}

export function MusicPlayer({ src, title, playing }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef({ cancelled: false });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = 0;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !src) return;

    fadeRef.current.cancelled = true;
    const signal = { cancelled: false };
    fadeRef.current = signal;

    if (playing) {
      audio.volume = 0;
      audio
        .play()
        .then(async () => {
          setIsPlaying(true);
          await fadeVolume(audio, 0, TARGET_VOLUME, FADE_IN_MS, signal);
        })
        .catch(() => setIsPlaying(false));
    } else {
      fadeVolume(audio, audio.volume, 0, FADE_OUT_MS, signal).then(() => {
        if (!signal.cancelled) {
          audio.pause();
          setIsPlaying(false);
        }
      });
    }

    return () => {
      signal.cancelled = true;
    };
  }, [playing, src]);

  if (!src) return null;

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    fadeRef.current.cancelled = true;
    const signal = { cancelled: false };
    fadeRef.current = signal;

    if (isPlaying) {
      await fadeVolume(audio, audio.volume, 0, FADE_OUT_MS, signal);
      if (!signal.cancelled) {
        audio.pause();
        setIsPlaying(false);
      }
      return;
    }

    audio.volume = 0;
    await audio.play();
    setIsPlaying(true);
    await fadeVolume(audio, 0, TARGET_VOLUME, FADE_IN_MS, signal);
  }

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
        title={title ?? "Musik"}
        className="fixed bottom-5 right-[max(1.25rem,calc(50%-240px+1.25rem))] z-40 grid h-12 w-12 place-items-center rounded-full bg-maroon text-gold-soft shadow-xl ring-4 ring-white/70"
      >
        {isPlaying ? (
          <span className="music-ring pointer-events-none absolute -inset-1 rounded-full border border-gold/70 border-t-transparent" />
        ) : null}
        <span className="absolute inset-0 animate-ping rounded-full bg-maroon/30" />
        {isPlaying ? (
          <Pause className="relative h-4 w-4" />
        ) : (
          <Play className="relative h-4 w-4 translate-x-px" />
        )}
      </button>
    </>
  );
}
