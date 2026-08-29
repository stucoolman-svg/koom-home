import { findReviewPurchase } from "../purchase";

export async function POST(request: Request) {
  const body = await request.json() as { email?: string; slug?: string };
  const orderId = await findReviewPurchase(body.email || "", body.slug || "");
  return Response.json(orderId ? { eligible: true } : { eligible: false, error: "Aucun achat de ce produit n’est associé à votre compte." }, { status: orderId ? 200 : 403 });
}
