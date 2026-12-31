import { useEffect, useState } from "react";
import { OFERTA_EIXO } from "../../types/data";

const STORAGE_KEY = "nucleo-eixo-offer-deadline";
const DURATION_MS = OFERTA_EIXO.countdownMinutes * 60 * 1000;

function readOrCreateDeadline(): number {
  const now = Date.now();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > now) return parsed;
    }
    const next = now + DURATION_MS;
    window.localStorage.setItem(STORAGE_KEY, String(next));
    return next;
  } catch {
    return now + DURATION_MS;
  }
}

export type OfferCountdownState = {
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
  progress: number;
  expired: boolean;
};

function formatRemaining(ms: number): OfferCountdownState {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return {
    hours,
    minutes,
    seconds,
    formatted: `${hours}:${minutes}:${seconds}`,
    progress: Math.min(1, clamped / DURATION_MS),
    expired: clamped === 0,
  };
}

/** Contador regressivo sincronizado entre banner, widget flutuante e overlay */
export function useOfferCountdown(): OfferCountdownState {
  const [deadline] = useState<number>(() => readOrCreateDeadline());
  const [remaining, setRemaining] = useState<number>(() => Math.max(0, deadline - Date.now()));

  useEffect(() => {
    const tick = () => {
      const next = Math.max(0, deadline - Date.now());
      setRemaining(next);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [deadline]);

  return formatRemaining(remaining);
}
