import { env } from "cloudflare:workers";
import { catalog } from "../../catalog";

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const ignoredWords = new Set(["de", "la", "le", "les", "des", "un", "une", "housse", "parure", "motif", "coton"]);

export async function findReviewPurchase(email: string, slug: string) {
  const product = catalog.find((item) => item.slug === slug);
  if (!product || !email) return null;
  const { results } = await env.DB.prepare("SELECT id, items FROM orders WHERE LOWER(email) = LOWER(?) ORDER BY created_at DESC").bind(email.trim()).all<{ id: string; items: string }>();
  const productName = normalize(product.name);
  const distinctiveWords = productName.split(" ").filter((word) => word.length >= 5 && !ignoredWords.has(word));
  for (const row of results) {
    const ordered = normalize(row.items);
    if (ordered.includes(productName) || ordered.includes(normalize(slug)) || (distinctiveWords.length > 0 && distinctiveWords.every((word) => ordered.includes(word)))) return row.id;
  }
  return null;
}
