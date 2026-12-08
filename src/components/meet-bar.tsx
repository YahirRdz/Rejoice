import { MEET_URL } from "@/lib/content";

/** Fija abajo en el celular, al alcance del pulgar. */
export function MeetBar() {
  return (
    <div className="meet-bar">
      <div className="mx-auto flex max-w-[760px] gap-2 sm:justify-end">
        <a href={MEET_URL} target="_blank" rel="noreferrer" className="btn flex-1 sm:flex-none sm:px-8">Entrar a Meet</a>
        <a href="/calendario.ics" className="btn-secondary">Calendario</a>
      </div>
    </div>
  );
}
