import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { orders } from "../../../../db/schema";

const statusMap: Record<string, string> = {
  announced: "En traitement", prepared: "Prête à expédier", accepted: "Expédiée",
  in_transit: "Expédiée", out_for_delivery: "Expédiée", delivered: "Livrée",
};

export async function POST(request: Request) {
  const configuredSecret = process.env.SHIPPING_WEBHOOK_SECRET;
  if (!configuredSecret) return Response.json({ error: "Webhook transporteur non configuré." }, { status: 503 });
  if (request.headers.get("x-koom-webhook-secret") !== configuredSecret) return Response.json({ error: "Signature invalide." }, { status: 401 });
  const payload = await request.json() as { orderId?: string; status?: string; estimatedDelivery?: string };
  const status = statusMap[String(payload.status || "").toLowerCase()];
  if (!payload.orderId || !status) return Response.json({ error: "Événement transporteur non reconnu." }, { status: 400 });
  await getDb().update(orders).set({ status, deliveryDate: payload.estimatedDelivery || null }).where(eq(orders.id, payload.orderId));
  return Response.json({ ok: true, orderId: payload.orderId, status });
}
