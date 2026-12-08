"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SESSIONS } from "@/lib/content";

// Cada sesión termina a las 10:00 p. m. de Ciudad de México (UTC-6).
function nextSession() {
  const now = Date.now();
  return SESSIONS.find((s) => Date.parse(`${s.date}T22:00:00-06:00`) > now)?.n ?? 0;
}

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

const useNextSession = () => useSyncExternalStore(subscribe, nextSession, () => 0);

/** Lista completa para la portada: una columna en el celular, dos en pantallas anchas. */
export function SessionList() {
  const next = useNextSession();

  return (
    <nav aria-label="Sesiones" className="mt-3 grid gap-2.5 sm:grid-cols-2">
      {SESSIONS.map((s) => (
        <Link
          key={s.n}
          href={`/sesiones/${s.n}`}
          className={`flex items-center gap-3 rounded-xl border bg-card px-4 py-3 text-ink no-underline active:bg-soft ${
            s.n === next ? "border-2 border-gold" : "border-line"
          }`}
        >
          <span className="flex-1">
            <span className="block text-sm font-bold text-accent">
              Sesión {s.n} · {s.short}
              {s.n === next && <span className="text-gold"> · Próxima</span>}
            </span>
            <span className="block font-display text-[1.1rem] leading-snug">{s.title}</span>
          </span>
          <span aria-hidden className="text-muted">→</span>
        </Link>
      ))}
    </nav>
  );
}

/** Selector compacto para cambiar de sesión: las cinco caben en un celular. */
export function SessionTabs({ current }: { current: number }) {
  const next = useNextSession();

  return (
    <nav aria-label="Sesiones" className="mt-1 mb-5 grid grid-cols-5 gap-1.5">
      {SESSIONS.map((s) => {
        const active = s.n === current;
        const [weekday, day] = s.short.split(" ");
        return (
          <Link
            key={s.n}
            href={`/sesiones/${s.n}`}
            aria-current={active ? "page" : undefined}
            aria-label={`Sesión ${s.n}, ${s.long}${s.n === next ? " (próxima)" : ""}`}
            className={`flex min-h-14 flex-col items-center justify-center rounded-lg border leading-tight no-underline ${
              active ? "border-accent bg-accent text-bg" : `bg-card text-ink ${s.n === next ? "border-2 border-gold" : "border-line"}`
            }`}
          >
            <span className="text-xs">{weekday}</span>
            <span className="text-lg font-bold">{day}</span>
          </Link>
        );
      })}
    </nav>
  );
}
