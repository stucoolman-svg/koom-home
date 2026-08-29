import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { getDb } from "../../../db";
import { returns } from "../../../db/schema";

async function authorized() {
  if (await getChatGPTUser()) return true;
  const host = (await headers()).get("host") || "";
  return host.startsWith("localhost:") || host.startsWith("127.0.0.1:");
}

async function ensureTable() {
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS returns (id integer PRIMARY KEY AUTOINCREMENT NOT NULL, reference text NOT NULL UNIQUE, order_id text NOT NULL, customer text NOT NULL, email text NOT NULL, product text NOT NULL, total real NOT NULL, reason text NOT NULL, status text DEFAULT 'En attente de dépôt' NOT NULL, inspection text DEFAULT 'À contrôler' NOT NULL, refund_status text DEFAULT 'En attente' NOT NULL, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_returns_status_created_at ON returns(status, created_at DESC)"),
  ]);
}

export async function POST(request: Request) {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  await ensureTable();
  const body = await request.json() as { orderId?: string; product?: string; total?: number; reason?: string };
  if (!body.orderId || !body.product || !body.reason) return Response.json({ error: "Informations de retour incomplètes." }, { status: 400 });
  const reference = `RET-${body.orderId.slice(-6)}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
  const [row] = await getDb().insert(returns).values({
    reference, orderId: body.orderId, customer: "Amélie Martin", email: "amelie@exemple.be", product: body.product,
    total: Number(body.total || 0), reason: body.reason,
  }).returning();
  return Response.json(row, { status: 201 });
}

export async function GET() {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  await ensureTable();
  return Response.json(await getDb().select().from(returns).orderBy(desc(returns.createdAt)));
}
