import { and, eq, gt } from "drizzle-orm";
import { getDb } from "../../../db";
import { giftCards } from "../../../db/schema";

const demoEmail = "amelie@exemple.be";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email") || demoEmail;
  const cards = await getDb().select().from(giftCards).where(and(eq(giftCards.email, email), eq(giftCards.status, "Active")));
  return Response.json({ balance: cards.reduce((sum, card) => sum + card.balance, 0), cards });
}

export async function POST(request: Request) {
  const body = await request.json() as { action?: string; code?: string; email?: string; amount?: number };
  const email = body.email || demoEmail;
  if (body.action === "redeem") {
    const code = String(body.code || "").trim().toUpperCase();
    const [card] = await getDb().select().from(giftCards).where(and(eq(giftCards.code, code), eq(giftCards.status, "Active")));
    if (!card) return Response.json({ error: "Cette carte est introuvable ou inactive." }, { status: 404 });
    if (card.email !== email) await getDb().update(giftCards).set({ email }).where(eq(giftCards.id, card.id));
    return Response.json({ balance: card.balance, code: card.code });
  }
  if (body.action === "spend") {
    const amount = Math.max(0, Number(body.amount || 0));
    const [card] = await getDb().select().from(giftCards).where(and(eq(giftCards.email, email), eq(giftCards.status, "Active"), gt(giftCards.balance, 0)));
    if (!card || card.balance < amount) return Response.json({ error: "Solde cadeau insuffisant." }, { status: 400 });
    const remaining = Math.round((card.balance - amount) * 100) / 100;
    await getDb().update(giftCards).set({ balance: remaining, status: remaining === 0 ? "Utilisée" : "Active" }).where(eq(giftCards.id, card.id));
    return Response.json({ paid: amount, balance: remaining });
  }
  return Response.json({ error: "Action inconnue." }, { status: 400 });
}
