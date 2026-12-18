import { createReadStream } from "fs";
import { Readable } from "stream";
import path from "path";

// force-dynamic: el archivo se lee en cada solicitud (no queda pegado a una
// version horneada en un build anterior).
export const dynamic = "force-dynamic";
export const revalidate = 0;

const catalogFile = path.join(
  process.cwd(),
  "app",
  "911_Nails_Catalogo_V39_5_Confianza_Fidelizacion-2.html",
);

// Se envia el HTML en streaming: las funciones de Vercel limitan a ~4.5 MB las
// respuestas normales, pero las respuestas en streaming no tienen ese limite.
// El catalogo (con imagenes embebidas) pesa mas de 6 MB.
export async function GET() {
  const stream = Readable.toWeb(
    createReadStream(catalogFile),
  ) as unknown as ReadableStream;

  return new Response(stream, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, must-revalidate",
    },
  });
}
