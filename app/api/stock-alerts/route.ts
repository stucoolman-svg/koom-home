import { env } from "cloudflare:workers";

export async function POST(request: Request) {
  const body = await request.json() as { email?: string; slug?: string; size?: string };
  if (!body.email || !body.slug) return Response.json({ error: "Adresse e-mail et produit requis." }, { status: 400 });
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS stock_alerts (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, slug TEXT NOT NULL, size TEXT, active INTEGER DEFAULT 1, created_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(email, slug, size))").run();
  await env.DB.prepare("INSERT OR IGNORE INTO stock_alerts (email, slug, size) VALUES (?, ?, ?)").bind(body.email.toLowerCase(), body.slug, body.size || null).run();
  return Response.json({ ok: true, message: "Alerte enregistrée." });
}
