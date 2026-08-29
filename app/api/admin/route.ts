import { and, desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { catalog } from "../../catalog";
import { getDb } from "../../../db";
import { coupons, customers, giftCards, managedProducts, orders, productSettings, promotions, returns } from "../../../db/schema";

async function authorized() {
  if(await getChatGPTUser()) return true;
  const host=(await headers()).get("host")||"";
  return host.startsWith("localhost:")||host.startsWith("127.0.0.1:");
}

async function seedIfNeeded() {
  const db = getDb();
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS coupons (code text PRIMARY KEY NOT NULL, label text NOT NULL, type text DEFAULT 'percent' NOT NULL, value real NOT NULL, minimum_order real DEFAULT 0 NOT NULL, usage_limit integer, usage_count integer DEFAULT 0 NOT NULL, active integer DEFAULT true NOT NULL, starts_at text, ends_at text, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS customers (email text PRIMARY KEY NOT NULL, name text NOT NULL, points integer DEFAULT 0 NOT NULL, banned integer DEFAULT false NOT NULL, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS returns (id integer PRIMARY KEY AUTOINCREMENT NOT NULL, reference text NOT NULL UNIQUE, order_id text NOT NULL, customer text NOT NULL, email text NOT NULL, product text NOT NULL, total real NOT NULL, reason text NOT NULL, status text DEFAULT 'En attente de dépôt' NOT NULL, inspection text DEFAULT 'À contrôler' NOT NULL, refund_status text DEFAULT 'En attente' NOT NULL, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_returns_status_created_at ON returns(status, created_at DESC)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_returns_email_created_at ON returns(email, created_at DESC)"),
  ]);
  const existingProducts = await db.select().from(productSettings).limit(1);
  if (!existingProducts.length) {
    const rows=catalog.map((product, index) => ({
        slug: product.slug,
        stock: 18 + index * 3,
        visible: true,
      }));
    for(let index=0;index<rows.length;index+=20) await db.insert(productSettings).values(rows.slice(index,index+20)).onConflictDoNothing();
  }
  const existingManaged = await db.select().from(managedProducts).limit(1);
  if (!existingManaged.length) {
    const rows=catalog.map((product,index)=>({slug:product.slug,name:product.name,category:product.category,detail:product.detail,description:`Une pièce Koom Home choisie pour sa matière, son confort et sa présence dans la maison.`,price:product.price,salePrice:product.salePrice??null,stock:18+index*3,sizes:JSON.stringify(product.sizes),images:JSON.stringify(product.images),visible:true}));
    for(let index=0;index<rows.length;index+=5) await db.insert(managedProducts).values(rows.slice(index,index+5)).onConflictDoNothing();
  }

  const existingOrders = await db.select().from(orders).limit(1);
  if (!existingOrders.length) {
    await db.insert(orders).values([
      { id: "KH-260724", customer: "Sophie Lambert", email: "sophie@exemple.be", address: "Rue du Bailli 42, 1050 Bruxelles", items: "Motif Harmonie Florale Rose × 1", total: 64.95, status: "Nouvelle", createdAt: "2026-07-27 09:14:00" },
      { id: "KH-260723", customer: "Nora El Amrani", email: "nora@exemple.be", address: "Chaussée de Charleroi 118, 1060 Bruxelles", items: "Serviette coton éponge × 4", total: 39.80, status: "En traitement", deliveryDate: "2026-07-30", createdAt: "2026-07-26 16:42:00" },
      { id: "KH-260722", customer: "Julien Martin", email: "julien@exemple.be", address: "Avenue Louise 231, 1050 Bruxelles", items: "Coussin tufté multicolore × 2", total: 15.90, status: "Prête à expédier", deliveryDate: "2026-07-29", createdAt: "2026-07-26 11:20:00" },
      { id: "KH-260721", customer: "Emma Dubois", email: "emma@exemple.be", address: "Rue de Namur 77, 1000 Bruxelles", items: "Harmonie Azur × 1", total: 64.95, status: "Expédiée", deliveryDate: "2026-07-28", createdAt: "2026-07-25 18:05:00" },
    ]);
  }
  const existingCustomers = await db.select().from(customers).limit(1);
  if (!existingCustomers.length) await db.insert(customers).values([
    { email:"amelie@exemple.be", name:"Amélie Martin", points:180 },
    { email:"sophie@exemple.be", name:"Sophie Lambert", points:75 },
    { email:"nora@exemple.be", name:"Nora El Amrani", points:240 },
  ]).onConflictDoNothing();
}

export async function GET() {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  await seedIfNeeded();
  const db = getDb();
  const [orderRows, promotionRows, giftRows, settingRows, managedRows, couponRows, customerRows, returnRows] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)),
    db.select().from(promotions).orderBy(desc(promotions.createdAt)),
    db.select().from(giftCards).orderBy(desc(giftCards.createdAt)),
    db.select().from(productSettings),
    db.select().from(managedProducts),
    db.select().from(coupons),
    db.select().from(customers),
    db.select().from(returns).orderBy(desc(returns.createdAt)),
  ]);
  const cardOwners = new Set(giftRows.map((card) => card.email.toLowerCase()));
  const missingCards = customerRows.filter((customer) => !cardOwners.has(customer.email.toLowerCase()));
  if (missingCards.length) {
    await db.insert(giftCards).values(missingCards.map((customer) => ({
      code: `KOOM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      amount: 0,
      balance: 0,
      recipient: customer.name,
      email: customer.email,
      status: "Active",
    })));
  }
  const cards = missingCards.length ? await db.select().from(giftCards).orderBy(desc(giftCards.createdAt)) : giftRows;
  return Response.json({ orders: orderRows, promotions: promotionRows, giftCards: cards, productSettings: settingRows, managedProducts: managedRows, coupons: couponRows, customers: customerRows, returns: returnRows });
}

export async function POST(request: Request) {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  const body = await request.json() as Record<string, string | number | boolean>;
  const db = getDb();

  if (body.entity === "promotion") {
    const [row] = await db.insert(promotions).values({
      name: String(body.name),
      scope: String(body.scope),
      target: String(body.target),
      value: Number(body.value),
      startsAt: String(body.startsAt),
      endsAt: String(body.endsAt),
      active: true,
    }).returning();
    return Response.json(row, { status: 201 });
  }

  if (body.entity === "giftCard") {
    const code = `KOOM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const amount = Number(body.amount);
    const email = String(body.email || "").trim() || `a-attribuer-${code.toLowerCase()}@koom.local`;
    const [row] = await db.insert(giftCards).values({
      code,
      amount,
      balance: amount,
      recipient: String(body.recipient || "À attribuer"),
      email,
    }).returning();
    return Response.json(row, { status: 201 });
  }
  if (body.entity === "return") {
    const [row] = await db.update(returns).set({
      status: String(body.status), inspection: String(body.inspection), refundStatus: String(body.refundStatus), updatedAt: new Date().toISOString(),
    }).where(eq(returns.id, Number(body.id))).returning();
    return Response.json(row);
  }
  if (body.entity === "coupon") {
    const code=String(body.code).trim().toUpperCase().replace(/\s+/g, "");
    const [row]=await db.insert(coupons).values({code,label:String(body.label||code),type:String(body.type||"percent"),value:Number(body.value),minimumOrder:Number(body.minimumOrder||0),usageLimit:body.usageLimit?Number(body.usageLimit):null,startsAt:body.startsAt?String(body.startsAt):null,endsAt:body.endsAt?String(body.endsAt):null}).returning();
    return Response.json(row,{status:201});
  }
  if (body.entity === "managedProduct") {
    const slug=String(body.slug||body.name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const [row]=await db.insert(managedProducts).values({slug,name:String(body.name),category:String(body.category),detail:String(body.detail||""),description:String(body.description||""),price:Number(body.price),salePrice:body.salePrice?Number(body.salePrice):null,stock:Number(body.stock||0),sizes:String(body.sizes||"[]"),images:String(body.images||"[]"),visible:true}).returning();
    return Response.json(row,{status:201});
  }

  return Response.json({ error: "Action inconnue" }, { status: 400 });
}

export async function PATCH(request: Request) {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  const body = await request.json() as Record<string, string | number | boolean | null>;
  const db = getDb();

  if (body.entity === "order") {
    const [row] = await db.update(orders).set({
      status: String(body.status),
      deliveryDate: body.deliveryDate ? String(body.deliveryDate) : null,
    }).where(eq(orders.id, String(body.id))).returning();
    return Response.json(row);
  }
  if (body.entity === "shippingLabel") {
    const [row]=await db.update(orders).set({ status:"En traitement" }).where(eq(orders.id,String(body.id))).returning();
    const label=`KOOM-${String(body.id)}-${crypto.randomUUID().slice(0,6).toUpperCase()}`;
    return Response.json({order:row,label,provider:"bpost",message:"Étiquette préparée. Le suivi bpost prendra ensuite le relais via le webhook configuré."});
  }
  if (body.entity === "customer") {
    const originalEmail=String(body.originalEmail||body.email).toLowerCase(); const email=String(body.email).trim().toLowerCase();
    const [row]=await db.update(customers).set({email,points:Number(body.points||0),banned:Boolean(body.banned),updatedAt:new Date().toISOString()}).where(eq(customers.email,originalEmail)).returning();
    return Response.json(row);
  }
  if (body.entity === "coupon") {
    const [row]=await db.update(coupons).set({active:Boolean(body.active)}).where(eq(coupons.code,String(body.code))).returning();
    return Response.json(row);
  }

  if (body.entity === "product") {
    const [row] = await db.update(productSettings).set({
      stock: Number(body.stock),
      visible: Boolean(body.visible),
      priceOverride: body.priceOverride === null || body.priceOverride === "" ? null : Number(body.priceOverride),
      updatedAt: new Date().toISOString(),
    }).where(eq(productSettings.slug, String(body.slug))).returning();
    return Response.json(row);
  }
  if (body.entity === "managedProduct") {
    const [row]=await db.update(managedProducts).set({name:String(body.name),category:String(body.category),detail:String(body.detail||""),description:String(body.description||""),price:Number(body.price),salePrice:body.salePrice?Number(body.salePrice):null,stock:Number(body.stock),sizes:String(body.sizes||"[]"),images:String(body.images||"[]"),visible:Boolean(body.visible),updatedAt:new Date().toISOString()}).where(eq(managedProducts.slug,String(body.slug))).returning();
    return Response.json(row);
  }

  if (body.entity === "promotion") {
    const [row] = await db.update(promotions).set({ active: Boolean(body.active) })
      .where(eq(promotions.id, Number(body.id))).returning();
    return Response.json(row);
  }

  if (body.entity === "giftCard") {
    const [row] = await db.update(giftCards).set({ status: String(body.status) })
      .where(eq(giftCards.id, Number(body.id))).returning();
    return Response.json(row);
  }

  return Response.json({ error: "Action inconnue" }, { status: 400 });
}

export async function DELETE(request: Request) {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  const url = new URL(request.url);
  const entity = url.searchParams.get("entity");
  const rawId=url.searchParams.get("id"); const id=Number(rawId);
  if(entity==="managedProduct"&&rawId){await getDb().delete(managedProducts).where(eq(managedProducts.slug,rawId));return Response.json({ok:true});}
  if(entity==="giftCard"&&id){await getDb().delete(giftCards).where(eq(giftCards.id,id));return Response.json({ok:true});}
  if(entity==="coupon"&&rawId){await getDb().delete(coupons).where(eq(coupons.code,rawId));return Response.json({ok:true});}
  if (entity !== "promotion" || !id) return Response.json({ error: "Requête invalide" }, { status: 400 });
  const db = getDb();
  await db.delete(promotions).where(and(eq(promotions.id, id)));
  return Response.json({ ok: true });
}
