import { serveMusic } from "@/lib/serve-music";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  return serveMusic(request, filename);
}

export async function HEAD(
  request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  const response = await serveMusic(request, filename);
  return new Response(null, { status: response.status, headers: response.headers });
}
