import { headers } from "next/headers";
import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../../chatgpt-auth";

const maxImageBytes = 10 * 1024 * 1024;

async function authorized() {
  if (await getChatGPTUser()) return true;
  const host = (await headers()).get("host") || "";
  return host.startsWith("localhost:") || host.startsWith("127.0.0.1:");
}

export async function POST(request: Request) {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  if (!env.PRODUCT_IMAGES) return Response.json({ error: "Le stockage d’images n’est pas disponible." }, { status: 503 });

  const form = await request.formData();
  const files = form.getAll("images").filter((value): value is File => value instanceof File);
  if (!files.length || files.length > 8) return Response.json({ error: "Importez entre 1 et 8 images." }, { status: 400 });

  const urls: string[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/") || file.size > maxImageBytes) {
      return Response.json({ error: "Chaque image doit être inférieure à 10 Mo." }, { status: 400 });
    }
    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const key = `products/${crypto.randomUUID()}.${extension}`;
    await env.PRODUCT_IMAGES.put(key, file.stream(), {
      httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" },
    });
    urls.push(`/api/admin/media?key=${encodeURIComponent(key)}`);
  }
  return Response.json({ urls }, { status: 201 });
}
