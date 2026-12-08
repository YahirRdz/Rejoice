import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Notes } from "@/components/notes";
import { Rich } from "@/components/rich";
import { SessionTabs } from "@/components/session-list";
import { SESSIONS, SOUL_SOURCE } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return SESSIONS.map((s) => ({ n: String(s.n) }));
}

const find = (n: string) => SESSIONS.find((s) => String(s.n) === n);

export async function generateMetadata({ params }: PageProps<"/sesiones/[n]">): Promise<Metadata> {
  const s = find((await params).n);
  return s ? { title: `Sesión ${s.n}: ${s.title}`, description: s.theme } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 border-t border-line pt-3.5">
      <h2 className="mb-2 text-[.8rem] font-bold tracking-wider text-muted uppercase">{title}</h2>
      {children}
    </section>
  );
}

export default async function SessionPage({ params }: PageProps<"/sesiones/[n]">) {
  const s = find((await params).n);
  if (!s) notFound();

  return (
    <>
      <header>
        <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 font-semibold no-underline">
          <span aria-hidden>←</span> Regocijarnos
        </Link>
        <SessionTabs current={s.n} />
      </header>
      <article className="sm:rounded-xl sm:border sm:border-line sm:bg-card sm:p-5">
        <p className="text-[.95rem] font-bold text-accent">Sesión {s.n} · {s.long}</p>
        <h1 className="font-display text-[1.6rem] leading-tight font-semibold text-balance">{s.title}</h1>
        <p className="mt-1.5 text-muted">{s.theme}</p>

        <Block title="Lectura">
          <p><Rich text={s.reading} /></p>
          {s.range && (
            <p className="hint"><b>Empieza:</b> {s.range.start} <b>Termina:</b> {s.range.end}</p>
          )}
        </Block>

        <Block title="Escrituras">
          <ul className="list">
            {s.scriptures.map((item) => (
              <li key={item.text}>
                <span className="mr-1.5 inline-block rounded-full border border-line px-2 text-xs font-bold text-accent">{item.volume}</span>
                <Rich text={item.text} />
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Referencias">
          {s.quote && (
            <blockquote className="quote mb-3">
              {s.quote.text}
              <small className="block text-sm text-muted"><Rich text={s.quote.source} /></small>
            </blockquote>
          )}
          <ul className="list">
            {s.references.map((r) => <li key={r}><Rich text={r} /></li>)}
          </ul>
        </Block>

        <Block title="Pregunta del alma">
          <div className="rounded-lg bg-soft px-3.5 py-3 font-display text-[1.08rem]">
            {s.soul}
            <small className="mt-1 block font-body text-[.82rem] text-muted"><Rich text={SOUL_SOURCE} /></small>
          </div>
        </Block>

        <Block title="Preguntas de reflexión">
          <ul className="list">{s.questions.map((q) => <li key={q}>{q}</li>)}</ul>
        </Block>

        <Block title="Mis notas">
          <Notes key={s.n} n={s.n} />
        </Block>
      </article>

      <nav aria-label="Otras sesiones" className="mt-6 flex justify-between gap-3">
        {s.n > 1 ? <Link href={`/sesiones/${s.n - 1}`} className="btn-secondary">← Sesión {s.n - 1}</Link> : <span />}
        {s.n < SESSIONS.length && <Link href={`/sesiones/${s.n + 1}`} className="btn-secondary">Sesión {s.n + 1} →</Link>}
      </nav>
    </>
  );
}
