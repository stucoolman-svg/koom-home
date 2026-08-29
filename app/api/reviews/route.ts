import { env } from "cloudflare:workers";
import { findReviewPurchase } from "./purchase";

async function ensureReviewSchema() {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, name TEXT NOT NULL, rating INTEGER NOT NULL, body TEXT NOT NULL, media TEXT, order_id TEXT, email TEXT, verified INTEGER DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS customers (email TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, points INTEGER DEFAULT 0 NOT NULL, banned INTEGER DEFAULT 0 NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TEXT DEFAULT CURRENT_TIMESTAMP NOT NULL)").run();
  const columns = await env.DB.prepare("PRAGMA table_info(reviews)").all<{ name: string }>();
  const names = new Set(columns.results.map((column) => column.name));
  if (!names.has("order_id")) await env.DB.prepare("ALTER TABLE reviews ADD COLUMN order_id TEXT").run();
  if (!names.has("email")) await env.DB.prepare("ALTER TABLE reviews ADD COLUMN email TEXT").run();
  await env.DB.batch([
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_reviews_slug_verified_created ON reviews (slug, verified, created_at DESC)"),
    env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_one_per_purchase ON reviews (order_id, slug, email) WHERE order_id IS NOT NULL AND email IS NOT NULL"),
  ]);
}

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") || "";
  await ensureReviewSchema();
  const { results } = await env.DB.prepare("SELECT id, slug, name, rating, body, media, verified, created_at FROM reviews WHERE slug = ? AND verified = 1 ORDER BY created_at DESC LIMIT 24").bind(slug).all();
  return Response.json({ reviews: results });
}

export async function POST(request: Request) {
  const body = await request.json() as { slug?: string; name?: string; rating?: number; body?: string; media?: string; email?: string };
  if (!body.slug || !body.name || !body.body || !body.email) return Response.json({ error: "Avis incomplet." }, { status: 400 });
  const orderId = await findReviewPurchase(body.email, body.slug);
  if (!orderId) return Response.json({ error: "Achat non vérifié." }, { status: 403 });
  await ensureReviewSchema();
  const existing = await env.DB.prepare("SELECT id FROM reviews WHERE UPPER(order_id) = UPPER(?) AND slug = ? AND LOWER(email) = LOWER(?) LIMIT 1").bind(orderId, body.slug, body.email.trim()).first();
  if (existing) return Response.json({ error: "Un avis a déjà été publié pour ce produit et cette commande." }, { status: 409 });

  const email = body.email.trim().toLowerCase();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO reviews (slug,name,rating,body,media,order_id,email,verified) VALUES (?,?,?,?,?,?,?,1)").bind(body.slug, body.name.trim().slice(0, 60), Math.max(1, Math.min(5, Number(body.rating) || 5)), body.body.trim().slice(0, 2000), body.media || null, orderId.toUpperCase(), email),
    env.DB.prepare("INSERT INTO customers (email,name,points,banned,created_at,updated_at) VALUES (?,?,50,0,CURRENT_TIMESTAMP,CURRENT_TIMESTAMP) ON CONFLICT(email) DO UPDATE SET points = points + 50, updated_at = CURRENT_TIMESTAMP").bind(email, body.name.trim().slice(0, 60)),
  ]);
  return Response.json({ ok: true, status: "verified", pointsEarned: 50 }, { status: 201 });
}
