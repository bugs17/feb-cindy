"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type MusicPlayerProps = {
  src: string | null;
  title?: string | null;
  playing: boolean;
};

export function MusicPlayer({ src, title, playing }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !src) return;

    if (playing) {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [playing, src]);

  if (!src) return null;

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    await audio.play();
    setIsPlaying(true);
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
