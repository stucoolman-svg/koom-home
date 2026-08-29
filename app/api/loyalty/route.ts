import { eq } from "drizzle-orm";
import { env } from "cloudflare:workers";
import { getDb } from "../../../db";
import { customers } from "../../../db/schema";

export async function POST(request: Request) {
  const { email = "amelie@exemple.be", name = "Amélie Martin", amount = 0 } = await request.json() as { email?: string; name?: string; amount?: number };
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS customers (email text PRIMARY KEY NOT NULL, name text NOT NULL, points integer DEFAULT 0 NOT NULL, banned integer DEFAULT false NOT NULL, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)").run();
  const db=getDb(); const [customer]=await db.select().from(customers).where(eq(customers.email,email));
  const earned=Math.floor(Math.max(0,Number(amount)));
  if(customer){const [row]=await db.update(customers).set({points:customer.points+earned,updatedAt:new Date().toISOString()}).where(eq(customers.email,email)).returning();return Response.json({points:row.points,earned});}
  const [row]=await db.insert(customers).values({email,name,points:earned}).returning();return Response.json({points:row.points,earned});
}
