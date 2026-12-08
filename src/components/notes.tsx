"use client";

import { useState, useSyncExternalStore } from "react";
import { SESSIONS } from "@/lib/content";
import { noteKey, readNote } from "@/lib/notes";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
};

export function Notes({ n }: { n: number }) {
  const stored = useSyncExternalStore(subscribe, () => readNote(n), () => "");
  // Respaldo en memoria por si el navegador no permite guardar.
  const [draft, setDraft] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  function save(value: string) {
    setDraft(value);
    try {
      localStorage.setItem(noteKey(n), value);
      setFailed(false);
    } catch {
      setFailed(true);
    }
    listeners.forEach((fn) => fn());
  }

  return (
    <>
      <textarea
        value={draft ?? stored}
        onChange={(e) => save(e.target.value)}
        aria-label={`Notas de la sesión ${n}`}
        placeholder="Una idea o pregunta para compartir..."
        className="min-h-28 w-full resize-y rounded-lg border border-line bg-bg px-3 py-2.5"
      />
      <p className="hint">
        {failed
          ? "Este navegador no permite guardar. Copia tus notas antes de salir."
          : "Se guardan solo en este navegador y no las ven los demás."}
      </p>
      <CopyNotes />
    </>
  );
}

function CopyNotes() {
  const [status, setStatus] = useState("");

  async function copy() {
    const text = SESSIONS.map((s) => ({ s, note: readNote(s.n).trim() }))
      .filter(({ note }) => note)
      .map(({ s, note }) => `Sesión ${s.n}: ${s.title}\n${note}`)
      .join("\n\n");
    if (!text) return setStatus("Todavía no hay notas.");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Notas copiadas.");
    } catch {
      setStatus("No se pudieron copiar.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="btn-secondary">
        Copiar todas mis notas
      </button>
      <span role="status" className="text-sm text-muted">{status}</span>
    </div>
  );
}
