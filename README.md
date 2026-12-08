# Rejoice

App web del círculo de lectura "Regocijarnos en la dádiva de Jesucristo" (Navidad 2026).

Next.js + TypeScript + Tailwind. Sin cuentas ni base de datos.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- Contenido de las sesiones, glosario y recursos: `src/lib/content.ts`.
- Las notas se guardan solo en el navegador (`localStorage`).
- Publicación: importar el repositorio en Vercel; no requiere variables de entorno.

## Para más adelante: compartir reflexiones

No está implementado. Si el grupo lo pide:

- Agregar Supabase (Postgres) para guardar las reflexiones por sesión.
- Entrada solo con el nombre, sin contraseña.
- Compartir debe ser una acción explícita: las notas privadas no se suben solas.
- Como el sitio es público, hará falta moderación o poder borrar publicaciones, límites contra spam y reglas de acceso (RLS).
