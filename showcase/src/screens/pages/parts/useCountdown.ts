import { useEffect, useState } from "react";
import {
  COUNTDOWN_DIVISORS,
  COUNTDOWN_REFERENCE_MS,
  COUNTDOWN_TARGET_MS,
  COUNTDOWN_TICK_MS,
  type CountdownUnit,
} from "@/data/pages/comingSoon";

export type CountdownParts = Record<CountdownUnit, number>;

const { MS_PER_SECOND, SECONDS_PER_MINUTE, MINUTES_PER_HOUR, HOURS_PER_DAY } = COUNTDOWN_DIVISORS;

/** Decompõe uma duração (ms) em dias, horas, minutos e segundos; nunca negativa. */
export function splitDuration(totalMs: number): CountdownParts {
  const totalSeconds = Math.max(0, Math.floor(totalMs / MS_PER_SECOND));
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  const totalMinutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const minutes = totalMinutes % MINUTES_PER_HOUR;
  const totalHours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  return {
    days: Math.floor(totalHours / HOURS_PER_DAY),
    hours: totalHours % HOURS_PER_DAY,
    minutes,
    seconds,
  };
}

/**
 * Contagem regressiva determinística: o "agora" parte de uma referência fixa e avança um
 * tique por segundo, sem ler o relógio do sistema durante a renderização.
 */
export function useCountdown(): CountdownParts {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setElapsedMs((current) => current + COUNTDOWN_TICK_MS), COUNTDOWN_TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  return splitDuration(COUNTDOWN_TARGET_MS - (COUNTDOWN_REFERENCE_MS + elapsedMs));
}
