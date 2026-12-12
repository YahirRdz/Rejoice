// Todo el contenido del círculo. Los textos admiten [enlace](url) y *cursiva*.
export const TITLE = "Regocijarnos en la dádiva de Jesucristo";
export const MEET_URL = "https://meet.google.com/bvu-taku-xpg";

const C = "https://www.churchofjesuschrist.org/study";
const es = (path: string) => `${C}/${path}?lang=spa`;

const TALMAGE = es("manual/jesus-the-christ");
const PMG = es("manual/preach-my-gospel-2023/04-chapter-3/09-chapter-3-lesson-2");
const INSTITUTO = es("manual/new-testament-institute-teacher-manual-2024/02-lesson-2");
const UCHTDORF = es("broadcasts/article/christmas-devotional/2010/12/010");
const CRISTO_VIVIENTE = es("liahona/2000/04");

export const SOUL_SOURCE = "De *Predicad Mi Evangelio*, capítulo 3, lección 2";

export const MOTTO = {
  text: "“Primero, regocijémonos en el nacimiento de nuestro Salvador.”",
  source: `Presidente Dieter F. Uchtdorf, [“Veamos la Navidad con nuevos ojos”](${UCHTDORF}), Devocional de Navidad 2010`,
};

type Volume = "Biblia" | "Libro de Mormón" | "Perla de Gran Precio";

export type Session = {
  n: number;
  date: string; // AAAA-MM-DD, hora de Ciudad de México
  short: string;
  long: string;
  title: string;
  theme: string;
  reading: string;
  range?: { start: string; end: string };
  scriptures: { volume: Volume; text: string }[];
  quote?: { text: string; source: string };
  references: string[];
  soul: string;
  questions: string[];
};

export const SESSIONS: Session[] = [
  {
    n: 1, date: "2026-12-11", short: "Vie 11 dic", long: "Viernes 11 de diciembre",
    title: "Cristo antes de Belén",
    theme: "Antes de nacer en un establo, Jesucristo ya había sido escogido para ser nuestro Salvador. Esta sesión pone el nacimiento dentro del plan del Padre.",
    reading: `[*Jesús el Cristo*, capítulo 2: Preexistencia y preordinación del Cristo](${es("manual/jesus-the-christ/chapter-2")}) (completo)`,
    scriptures: [
      { volume: "Biblia", text: `[Juan 1:1–14](${es("scriptures/nt/john/1")}): el Verbo que estaba con Dios se hizo carne.` },
      { volume: "Libro de Mormón", text: `[Éter 3:14–16](${es("scriptures/bofm/ether/3")}): el Señor se muestra al hermano de Jared como fue preparado desde la fundación del mundo.` },
      { volume: "Libro de Mormón", text: `[Mosíah 3:5–8](${es("scriptures/bofm/mosiah/3")}): el rey Benjamín profetiza que el Señor descendería del cielo y que Su madre se llamaría María.` },
      { volume: "Perla de Gran Precio", text: `[Abraham 3:22–27](${es("scriptures/pgp/abr/3")}): el concilio en los cielos.` },
    ],
    quote: { text: "“[Su vida] no comenzó en Belén ni concluyó en el Calvario.”", source: `[“El Cristo Viviente: El testimonio de los Apóstoles”](${CRISTO_VIVIENTE}), 2000` },
    references: [`[*Predicad Mi Evangelio*, capítulo 3, lección 2: El plan de salvación del Padre Celestial](${PMG}). Lee la sección sobre la vida preterrenal.`],
    soul: "¿De dónde vengo? ¿Cuál es el propósito de la vida?",
    questions: [
      "¿Qué sientes al pensar que tu necesidad de un Salvador fue contemplada desde antes de que nacieras?",
      "¿Por qué crees que importaba tanto defender la libertad de escoger?",
      "¿En qué decisiones de hoy sientes que ejerces ese albedrío, y cómo las vives?",
      "¿Qué te dice del Padre que Su plan incluyera la libertad, aun sabiendo que podíamos equivocarnos?",
      "Si el Salvador “se hizo carne” y vivió entre nosotros, ¿qué te dice eso sobre cuánto entiende lo que tú vives?",
      "¿Qué significa para ti que el Señor se mostrara tal como es, y cómo lo relacionas con tu propia vida?",
      "¿Cómo te ayuda saber que no estás solo, ni ahora ni en el pasado, a la hora de buscar a Dios?",
    ],
  },
  {
    n: 2, date: "2026-12-15", short: "Mar 15 dic", long: "Martes 15 de diciembre",
    title: "Zacarías, Elisabet y el precursor",
    theme: "Dios contesta oraciones de años y prepara el camino. El anuncio de Juan el Bautista abre el relato del nacimiento.",
    reading: `[*Jesús el Cristo*, capítulo 7, parte 1](${es("manual/jesus-the-christ/chapter-7")}): sección “Juan el Precursor”.`,
    range: { start: "al inicio del capítulo.", end: "en “…hasta el día de su manifestación a Israel.”, justo antes del subtítulo “La anunciación a la virgen”." },
    scriptures: [
      { volume: "Biblia", text: `[Lucas 1:5–25 y 57–80](${es("scriptures/nt/luke/1")}): el ángel visita a Zacarías, nace Juan y Zacarías profetiza.` },
      { volume: "Libro de Mormón", text: `[1 Nefi 10:7–10](${es("scriptures/bofm/1-ne/10")}): Lehi profetiza del profeta que prepararía el camino y bautizaría al Mesías.` },
    ],
    references: [
      `[*Nuevo Testamento: Manual del maestro de Instituto*, lección “Mateo 1; Lucas 1”](${INSTITUTO}). Enseña que fortalecemos a otros cuando testificamos de Jesucristo, como hicieron Zacarías y Elisabet.`,
      "En esa lección se cita al élder David A. Bednar, que propuso cambiar la pregunta “¿estás listo para la Navidad?” por si estamos listos para Cristo.",
    ],
    soul: "¿Hay un Dios que se preocupe por mí? ¿Cómo puedo saber que le importo?",
    questions: [
      "Zacarías y Elisabet oraron por un hijo durante años. ¿Qué te enseña su historia sobre los tiempos de Dios?",
      "¿Qué oración tuya sigue esperando respuesta, y cómo te ayuda este relato a esperar con fe?",
      "Juan preparó el camino del Señor. ¿Qué puedes preparar en tu vida esta Navidad para recibirlo?",
    ],
  },
  {
    n: 3, date: "2026-12-18", short: "Vie 18 dic", long: "Viernes 18 de diciembre",
    title: "“He aquí la sierva del Señor”",
    theme: "María recibe la visita de Gabriel, visita a Elisabet, y José decide confiar. Dos personas comunes dicen sí a algo que no entienden del todo.",
    reading: `[*Jesús el Cristo*, capítulo 7, parte 2](${es("manual/jesus-the-christ/chapter-7")}): secciones “La anunciación a la virgen”, “María visita a su prima Elisabet” y “María y José”.`,
    range: { start: "en el subtítulo “La anunciación a la virgen”.", end: "al final de “María y José”, antes de “Notas al capítulo 7” (las notas son opcionales)." },
    scriptures: [
      { volume: "Biblia", text: `[Lucas 1:26–56](${es("scriptures/nt/luke/1")}): la anunciación y el cántico de María.` },
      { volume: "Biblia", text: `[Mateo 1:18–25](${es("scriptures/nt/matt/1")}): el sueño de José.` },
      { volume: "Libro de Mormón", text: `[1 Nefi 11:13–22](${es("scriptures/bofm/1-ne/11")}): Nefi ve en visión a la virgen, madre del Hijo de Dios.` },
      { volume: "Libro de Mormón", text: `[Alma 7:10](${es("scriptures/bofm/alma/7")}): Alma profetiza que el Salvador nacería de María.` },
    ],
    references: [
      `[*Nuevo Testamento: Manual del maestro de Instituto*, lección “Mateo 1; Lucas 1”](${INSTITUTO}). Enseña que podemos hacer cosas difíciles cuando buscamos conocer la voluntad de Dios y nos sometemos a ella, como María y José.`,
      `[“Un ángel se apareció a María y a José”, *Plan de estudio de la Navidad*](${es("manual/christmas-study-plan-2024/03")}).`,
    ],
    soul: "¿Por qué la vida es tan difícil en ocasiones? ¿Dónde puedo hallar fortaleza en tales momentos?",
    questions: [
      "María preguntó “¿cómo será esto?” y aun así aceptó. ¿Qué diferencia hay entre dudar y preguntar con fe?",
      "José tuvo que tomar una decisión difícil con poca información. ¿Dónde encontró fortaleza?",
      "Nefi vio a María seiscientos años antes. ¿Qué te dice eso del lugar que tiene cada persona en el plan de Dios?",
    ],
  },
  {
    n: 4, date: "2026-12-21", short: "Lun 21 dic", long: "Lunes 21 de diciembre",
    title: "El niño de Belén",
    theme: "El Hijo de Dios nace en el lugar más humilde. Los pastores son los primeros en saberlo, y en el templo Simeón y Ana lo reconocen.",
    reading: `[*Jesús el Cristo*, capítulo 8, parte 1](${es("manual/jesus-the-christ/chapter-8")}): secciones “El nacimiento de Jesús” y “La observancia estricta de los requisitos de la ley”.`,
    range: { start: "al inicio del capítulo.", end: "justo antes del subtítulo “Los magos buscan al rey”." },
    scriptures: [
      { volume: "Biblia", text: `[Lucas 2:1–39](${es("scriptures/nt/luke/2")}): el nacimiento, los pastores, Simeón y Ana.` },
      { volume: "Libro de Mormón", text: `[Helamán 14:1–6](${es("scriptures/bofm/hel/14")}): Samuel el lamanita anuncia las señales del nacimiento.` },
      { volume: "Libro de Mormón", text: `[1 Nefi 11:16–21](${es("scriptures/bofm/1-ne/11")}): Nefi aprende sobre la condescendencia de Dios.` },
    ],
    quote: { text: "“Pero las nuevas que el ángel vino a compartir no eran de temerse.”", source: `Élder L. Whitney Clayton, [“No temáis”](${es("broadcasts/article/christmas-devotional/2015/12/fear-not")}), Devocional de Navidad 2015` },
    references: [
      `[*Nuevo Testamento: Manual del maestro de Instituto*, lección “Mateo 2; Lucas 2”](${es("manual/new-testament-institute-teacher-manual-2024/03-lesson-3")}). Enseña que la condescendencia de Jesucristo muestra Su humildad y Su amor por nosotros.`,
      `[“Jesucristo nació y fue presentado en el templo”, *Plan de estudio de la Navidad*](${es("manual/christmas-study-plan-2024/07")}).`,
    ],
    soul: "¿Cómo puedo creer en Dios cuando suceden tantas cosas malas?",
    questions: [
      "No hubo lugar en el mesón. ¿Qué nos enseña que el Salvador escogiera nacer así?",
      "El ángel dijo a los pastores que no temieran. ¿Qué temor quieres entregarle a Él esta Navidad?",
      "Simeón esperó toda su vida para ver al Mesías. ¿Qué te enseña su paciencia cuando las cosas no salen como esperas?",
    ],
  },
  {
    n: 5, date: "2026-12-22", short: "Mar 22 dic", long: "Martes 22 de diciembre",
    title: "Una noche sin oscuridad",
    theme: "Los magos buscan al Rey, la familia huye a Egipto, y en América los creyentes ven la señal del nacimiento. Cerramos regocijándonos en la dádiva.",
    reading: `[*Jesús el Cristo*, capítulo 8, parte 2](${es("manual/jesus-the-christ/chapter-8")}): secciones “Los magos buscan al rey”, “La huída a Egipto”, “El nacimiento de Jesús es manifestado a los nefitas” y “El tiempo del nacimiento de Jesús”.`,
    range: { start: "en el subtítulo “Los magos buscan al rey”.", end: "antes de “Notas al capítulo 8” (las notas son opcionales)." },
    scriptures: [
      { volume: "Biblia", text: `[Mateo 2](${es("scriptures/nt/matt/2")}): los magos, Herodes y la huida a Egipto.` },
      { volume: "Libro de Mormón", text: `[3 Nefi 1:4–21](${es("scriptures/bofm/3-ne/1")}): los creyentes amenazados, la voz del Señor a Nefi, la noche sin oscuridad y la nueva estrella.` },
      { volume: "Libro de Mormón", text: `[Alma 7:11–13](${es("scriptures/bofm/alma/7")}): para qué vino: tomar sobre sí nuestros dolores y enfermedades.` },
    ],
    references: [
      `Élder Neil L. Andersen, [“Para los justos, la Navidad significa que todo saldrá bien”](${es("broadcasts/christmas-devotional/2022/12/13andersen")}), Devocional de Navidad 2022. Habla del relato de 3 Nefi 1 y de por qué el Señor esperó hasta la última noche.`,
      `[“Profecías del nacimiento de Jesucristo”, *Plan de estudio de la Semana Santa*](${es("manual/easter-plan/10-sunday")}), sobre la profecía de Samuel.`,
      `Presidente Dieter F. Uchtdorf, [“Veamos la Navidad con nuevos ojos”](${UCHTDORF}), Devocional de Navidad 2010, para el cierre.`,
    ],
    soul: "¿Cómo puedo llegar a ser una mejor persona?",
    questions: [
      "Los creyentes nefitas fueron fieles cuando parecía que la señal no llegaría. ¿Qué promesa de Dios estás esperando tú?",
      "Los magos ofrecieron regalos. ¿Qué regalo puedes ofrecerle tú a Cristo esta Navidad?",
      "Después de estas cinco sesiones, ¿qué significa para ti regocijarte en la dádiva de Jesucristo?",
    ],
  },
];

export const GLOSSARY: [string, string][] = [
  ["Preexistencia", "La vida de Jesucristo, y la nuestra, antes de nacer en la tierra."],
  ["Preordinación", "El llamamiento de Jesucristo a Su misión antes de la creación del mundo."],
  ["Precursor", "El que va delante para preparar el camino. Así se llama a Juan el Bautista."],
  ["Anunciación", "El anuncio del ángel Gabriel a María de que sería la madre del Hijo de Dios."],
  ["Condescendencia de Dios", "Que Dios descendiera a la condición humana. Nefi pregunta por ella en 1 Nefi 11."],
  ["Advenimiento", "La venida del Mesías esperado."],
  ["Dádiva", "Un regalo que se recibe sin haberlo ganado. En este círculo, la dádiva es Jesucristo mismo."],
];

export const RESOURCES = [
  `[*Jesús el Cristo*, en español](${TALMAGE})`,
  `[*Predicad Mi Evangelio*, capítulo 3, lección 2 (preguntas del alma)](${PMG})`,
  `[*Nuevo Testamento: Manual del maestro de Instituto*](${INSTITUTO})`,
  `[*Plan de estudio de la Navidad*](${es("manual/christmas-study-plan-2024/03")})`,
  `[“El Cristo Viviente: El testimonio de los Apóstoles”](${CRISTO_VIVIENTE})`,
  `[Enlace de la videollamada](${MEET_URL})`,
];
