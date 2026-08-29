import { and, eq, lte, or, isNull } from "drizzle-orm";
import { getDb } from "../../../db";
import { coupons } from "../../../db/schema";
import { env } from "cloudflare:workers";

export async function POST(request: Request) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS coupons (code text PRIMARY KEY NOT NULL, label text NOT NULL, type text DEFAULT 'percent' NOT NULL, value real NOT NULL, minimum_order real DEFAULT 0 NOT NULL, usage_limit integer, usage_count integer DEFAULT 0 NOT NULL, active integer DEFAULT true NOT NULL, starts_at text, ends_at text, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)").run();
  const { code, subtotal } = await request.json() as { code?: string; subtotal?: number };
  const normalized = String(code || "").trim().toUpperCase();
  const amount = Math.max(0, Number(subtotal || 0));
  const [coupon] = await getDb().select().from(coupons).where(eq(coupons.code, normalized));
  const now = new Date().toISOString().slice(0, 10);
  if (!coupon || !coupon.active || (coupon.startsAt && coupon.startsAt > now) || (coupon.endsAt && coupon.endsAt < now) || (coupon.usageLimit !== null && coupon.usageCount >= coupon.usageLimit)) return Response.json({ error: "Ce code n’est plus disponible." }, { status: 404 });
  if (amount < coupon.minimumOrder) return Response.json({ error: `Ce code est valable dès ${coupon.minimumOrder.toFixed(2)} € d’achat.` }, { status: 400 });
  const discount = Math.min(amount, coupon.type === "fixed" ? coupon.value : Math.round(amount * coupon.value) / 100);
  return Response.json({ code: coupon.code, label: coupon.label, discount, total: Math.round((amount - discount) * 100) / 100 });
}
