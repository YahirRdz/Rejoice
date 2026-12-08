import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { MeetBar } from "@/components/meet-bar";
import { Rich } from "@/components/rich";
import { GLOSSARY, RESOURCES, TITLE } from "@/lib/content";
import "./globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
const source = Source_Sans_3({ variable: "--font-source", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s · Regocijarnos" },
  description: "Círculo de lectura navideño sobre el nacimiento de Jesucristo con Jesús el Cristo, de James E. Talmage.",
  appleWebApp: { title: "Regocijarnos" },
  icons: { icon: "/icons/192", apple: "/icons/180" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#111a16" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${fraunces.variable} ${source.variable}`}>
      <body>
        <main className="safe-main mx-auto max-w-[760px]">
          {children}

          <div className="mt-7 space-y-2.5">
            <details className="fold">
              <summary>Glosario breve</summary>
              <dl className="mb-3.5 grid gap-3">
                {GLOSSARY.map(([term, meaning]) => (
                  <div key={term} className="rounded-lg bg-soft px-3.5 py-2.5">
                    <dt className="font-bold">{term}</dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details className="fold">
              <summary>Recursos</summary>
              <ul className="list mb-3.5">
                {RESOURCES.map((r) => <li key={r}><Rich text={r} /></li>)}
              </ul>
              <p className="hint">Si no puedes asistir a alguna sesión, avisa con tiempo y lee la parte asignada de todos modos.</p>
            </details>
          </div>
        </main>
        <MeetBar />
      </body>
    </html>
  );
}
