import { and, eq, gt } from "drizzle-orm";
import { getDb } from "../../../db";
import { giftCards } from "../../../db/schema";

const demoEmail = "amelie@exemple.be";

function recipientName(email: string) {
  const local = email.split("@")[0] || "Client Koom";
  return local.replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function ensureKoomCard(email: string) {
  const db = getDb();
  const existing = await db.select().from(giftCards).where(eq(giftCards.email, email));
  if (existing.length) return existing;
  await db.insert(giftCards).values({
    code: `KOOM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    amount: 0,
    balance: 0,
    recipient: recipientName(email),
    email,
    status: "Active",
  });
  return db.select().from(giftCards).where(eq(giftCards.email, email));
}

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email") || demoEmail;
  const cards = (await ensureKoomCard(email)).filter((card) => card.status === "Active");
  return Response.json({ balance: cards.reduce((sum, card) => sum + card.balance, 0), cards });
}

export async function POST(request: Request) {
  const body = await request.json() as { action?: string; code?: string; email?: string; amount?: number };
  const email = body.email || demoEmail;
  if (body.action === "redeem") {
    const code = String(body.code || "").trim().toUpperCase();
    const [card] = await getDb().select().from(giftCards).where(and(eq(giftCards.code, code), eq(giftCards.status, "Active")));
    if (!card) return Response.json({ error: "Cette carte est introuvable ou inactive." }, { status: 404 });
    if (card.email !== email) await getDb().update(giftCards).set({ email, recipient: recipientName(email) }).where(eq(giftCards.id, card.id));
    return Response.json({ balance: card.balance, code: card.code });
  }
  if (body.action === "spend") {
    const amount = Math.max(0, Number(body.amount || 0));
    const code = String(body.code || "").trim().toUpperCase();
    const [card] = code
      ? await getDb().select().from(giftCards).where(and(eq(giftCards.code, code), eq(giftCards.status, "Active"), gt(giftCards.balance, 0)))
      : await getDb().select().from(giftCards).where(and(eq(giftCards.email, email), eq(giftCards.status, "Active"), gt(giftCards.balance, 0)));
    if (!card || card.balance < amount) return Response.json({ error: "Solde cadeau insuffisant." }, { status: 400 });
    const remaining = Math.round((card.balance - amount) * 100) / 100;
    await getDb().update(giftCards).set({ balance: remaining, status: remaining === 0 ? "Utilisée" : "Active" }).where(eq(giftCards.id, card.id));
    return Response.json({ paid: amount, balance: remaining });
  }
  if (body.action === "lookup") {
    const code = String(body.code || "").trim().toUpperCase();
    const [card] = await getDb().select().from(giftCards).where(and(eq(giftCards.code, code), eq(giftCards.status, "Active")));
    if (!card) return Response.json({ error: "Carte introuvable ou inactive." }, { status: 404 });
    return Response.json({ code: card.code, recipient: card.recipient, balance: card.balance, status: card.status });
  }
  return Response.json({ error: "Action inconnue." }, { status: 400 });
}
