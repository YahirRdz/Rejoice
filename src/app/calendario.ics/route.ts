import { MEET_URL, SESSIONS } from "@/lib/content";

export const dynamic = "force-static";

const escape = (v: string) => v.replace(/[\;,]/g, "\\$&");

// Las líneas de un .ics no deben pasar de 75 octetos.
function fold(line: string) {
  let out = "";
  let size = 0;
  for (const ch of line) {
    const bytes = Buffer.byteLength(ch);
    if (size + bytes > 74) {
      out += "\r\n ";
      size = 1;
    }
    out += ch;
    size += bytes;
  }
  return out;
}

// 9–10 p. m. de Ciudad de México (UTC-6) equivale a 03:00–04:00 UTC del día siguiente.
const utc = (date: string, time: string) =>
  new Date(`${date}T${time}:00-06:00`).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function GET() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rejoice//Circulo de lectura//ES",
    ...SESSIONS.flatMap((s) => [
      "BEGIN:VEVENT",
      `UID:sesion-${s.n}-2026@rejoice`,
      "DTSTAMP:20261201T000000Z",
      `DTSTART:${utc(s.date, "21:00")}`,
      `DTEND:${utc(s.date, "22:00")}`,
      `SUMMARY:${escape(`Sesión ${s.n}: ${s.title}`)}`,
      `LOCATION:${MEET_URL}`,
      `DESCRIPTION:${escape(s.theme)}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="regocijarnos.ics"',
    },
  });
}
