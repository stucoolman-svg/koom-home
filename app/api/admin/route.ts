import { and, desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { catalog } from "../../catalog";
import { getDb } from "../../../db";
import { giftCards, managedProducts, orders, productSettings, promotions } from "../../../db/schema";

async function authorized() {
  if(await getChatGPTUser()) return true;
  const host=(await headers()).get("host")||"";
  return host.startsWith("localhost:")||host.startsWith("127.0.0.1:");
}

async function seedIfNeeded() {
  const db = getDb();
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
}

export async function GET() {
  if (!(await authorized())) return Response.json({ error: "Non autorisé" }, { status: 401 });
  await seedIfNeeded();
  const db = getDb();
  const [orderRows, promotionRows, giftRows, settingRows, managedRows] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)),
    db.select().from(promotions).orderBy(desc(promotions.createdAt)),
    db.select().from(giftCards).orderBy(desc(giftCards.createdAt)),
    db.select().from(productSettings),
    db.select().from(managedProducts),
  ]);
  return Response.json({ orders: orderRows, promotions: promotionRows, giftCards: giftRows, productSettings: settingRows, managedProducts: managedRows });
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
    const [row] = await db.insert(giftCards).values({
      code,
      amount,
      balance: amount,
      recipient: String(body.recipient),
      email: String(body.email),
    }).returning();
    return Response.json(row, { status: 201 });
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
  if (entity !== "promotion" || !id) return Response.json({ error: "Requête invalide" }, { status: 400 });
  const db = getDb();
  await db.delete(promotions).where(and(eq(promotions.id, id)));
  return Response.json({ ok: true });
}
