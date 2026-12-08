// Las notas viven solo en el navegador (mismas claves que usaba la versión anterior).
export const noteKey = (n: number) => `regocijarnos-nota-${n}`;

export function readNote(n: number) {
  try {
    return localStorage.getItem(noteKey(n)) ?? "";
  } catch {
    return "";
  }
}
