import { useCallback, useEffect, useState } from "react";
import { PLAYBACK_TICK_MS } from "@/data/plugins/videoPlayer";

const TICK_SECONDS = PLAYBACK_TICK_MS / 1000;

type PlaybackOptions = { durationSeconds: number; autoplay?: boolean; loop?: boolean };

/**
 * Linha do tempo simulada de um player: play/pause, posição, mudo e loop.
 * A mídia é local e não tem arquivo; o relógio é um `setInterval`.
 */
export function usePlayback({ durationSeconds, autoplay = false, loop = false }: PlaybackOptions) {
  const [playing, setPlaying] = useState(autoplay);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(autoplay);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setTime((current) => {
        const next = current + TICK_SECONDS;
        if (next < durationSeconds) return next;
        if (!loop) setPlaying(false);
        return loop ? 0 : durationSeconds;
      });
    }, PLAYBACK_TICK_MS);
    return () => window.clearInterval(interval);
  }, [playing, durationSeconds, loop]);

  const toggle = useCallback(() => {
    setTime((current) => (current >= durationSeconds ? 0 : current));
    setPlaying((value) => !value);
  }, [durationSeconds]);

  const seek = useCallback((seconds: number) => setTime(Math.min(durationSeconds, Math.max(0, seconds))), [durationSeconds]);
  const toggleMute = useCallback(() => setMuted((value) => !value), []);

  return { playing, time, muted, toggle, seek, toggleMute };
}
