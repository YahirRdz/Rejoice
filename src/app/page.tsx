import { Rich } from "@/components/rich";
import { SessionList } from "@/components/session-list";
import { MOTTO, TITLE } from "@/lib/content";

export default function Home() {
  return (
    <>
      <header>
        <p className="mb-1.5 text-[.95rem] text-muted">Círculo de lectura · Navidad 2026</p>
        <h1 className="font-display text-[1.85rem] leading-tight font-semibold text-balance sm:text-[2.1rem]">{TITLE}</h1>
        <p className="mt-3 text-muted">
          Cinco sesiones para leer el nacimiento de Jesucristo en <i>Jesús el Cristo</i>, de James E. Talmage.
        </p>
        <p className="mt-3 text-sm font-semibold">9:00 – 10:00 p. m., hora de Ciudad de México</p>
      </header>

      <section aria-labelledby="calendario" className="mt-6">
        <h2 id="calendario" className="font-display text-[1.35rem] font-semibold">Calendario</h2>
        <SessionList />
      </section>

      <blockquote className="quote mt-6 font-display text-[1.1rem]">
        {MOTTO.text}
        <small className="mt-1 block font-body text-sm text-muted"><Rich text={MOTTO.source} /></small>
      </blockquote>
    </>
  );
}
