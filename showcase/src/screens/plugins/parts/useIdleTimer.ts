import { useEffect, useRef, useState } from "react";

const TICK_MS = 1000;
const ACTIVITY_EVENTS = ["mousemove", "keydown", "scroll", "click"] as const;

type IdleTimerOptions = {
  /** Segundos sem atividade até o estado "ocioso". */
  idleLimitSeconds: number;
};

type IdleTimerState = {
  /** `true` enquanto o usuário está ocioso. */
  idle: boolean;
  /** Incrementa a cada vez que o usuário volta de um período ocioso. */
  returnCount: number;
  /** Incrementa a cada vez que o limite de ociosidade é atingido. */
  idleCount: number;
};

/**
 * Cronômetro de inatividade global: conta segundos desde o último
 * mouse/teclado/scroll/clique e marca `idle` ao atingir o limite.
 */
export function useIdleTimer({ idleLimitSeconds }: IdleTimerOptions): IdleTimerState {
  const [state, setState] = useState<IdleTimerState>({ idle: false, returnCount: 0, idleCount: 0 });
  const idleSecondsRef = useRef(0);
  const idleRef = useRef(false);

  useEffect(() => {
    const reset = () => {
      idleSecondsRef.current = 0;
      if (idleRef.current) {
        idleRef.current = false;
        setState((current) => ({ ...current, idle: false, returnCount: current.returnCount + 1 }));
      }
    };
    const tick = () => {
      idleSecondsRef.current += 1;
      if (!idleRef.current && idleSecondsRef.current >= idleLimitSeconds) {
        idleRef.current = true;
        setState((current) => ({ ...current, idle: true, idleCount: current.idleCount + 1 }));
      }
    };

    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, reset));
    const interval = window.setInterval(tick, TICK_MS);
    return () => {
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, reset));
      window.clearInterval(interval);
    };
  }, [idleLimitSeconds]);

  return state;
}
