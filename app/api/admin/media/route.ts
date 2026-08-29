import { env } from "cloudflare:workers";

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get("key") || "";
  if (!key.startsWith("products/")) return new Response("Image introuvable", { status: 404 });
  if (!env.PRODUCT_IMAGES) return new Response("Image indisponible", { status: 503 });
  const object = await env.PRODUCT_IMAGES.get(key);
  if (!object) return new Response("Image introuvable", { status: 404 });
  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType || "image/jpeg",
      "Cache-Control": object.httpMetadata?.cacheControl || "public, max-age=86400",
    },
  });
}
