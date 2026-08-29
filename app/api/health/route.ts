export async function GET() {
  const configured = {
    stripe: Boolean(process.env.STRIPE_SECRET_KEY),
    bpost: Boolean(process.env.BPOST_API_KEY),
    email: Boolean(process.env.RESEND_API_KEY),
    analytics: Boolean(process.env.NEXT_PUBLIC_GA_ID),
  };
  return Response.json({ status: "ok", service: "Koom Home", integrations: configured });
}
