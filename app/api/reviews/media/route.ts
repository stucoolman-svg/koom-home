import { env } from "cloudflare:workers";
import { findReviewPurchase } from "../purchase";

const maxFileBytes = 15 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"]);

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get("key") || "";
  if (!key.startsWith("reviews/")) return new Response("Média introuvable", { status: 404 });
  const object = await env.PRODUCT_IMAGES?.get(key);
  if (!object) return new Response("Média introuvable", { status: 404 });
  return new Response(object.body, { headers: { "Content-Type": object.httpMetadata?.contentType || "application/octet-stream", "Cache-Control": "public, max-age=31536000, immutable" } });
}

export async function POST(request: Request) {
  if (!env.PRODUCT_IMAGES) return Response.json({ error: "Le stockage des médias n’est pas disponible." }, { status: 503 });
  const form = await request.formData();
  if (!(await findReviewPurchase(String(form.get("email") || ""), String(form.get("slug") || "")))) return Response.json({ error: "Achat non vérifié." }, { status: 403 });
  const files = form.getAll("media").filter((value): value is File => value instanceof File && value.size > 0);
  if (!files.length || files.length > 3) return Response.json({ error: "Ajoutez entre 1 et 3 médias." }, { status: 400 });

  const urls: string[] = [];
  for (const file of files) {
    if (!allowedTypes.has(file.type) || file.size > maxFileBytes) return Response.json({ error: "Format non pris en charge ou fichier supérieur à 15 Mo." }, { status: 400 });
    const extension = file.type.split("/")[1].replace("jpeg", "jpg");
    const key = `reviews/${crypto.randomUUID()}.${extension}`;
    await env.PRODUCT_IMAGES.put(key, file.stream(), { httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" } });
    urls.push(`/api/reviews/media?key=${encodeURIComponent(key)}`);
  }
  return Response.json({ urls }, { status: 201 });
}
