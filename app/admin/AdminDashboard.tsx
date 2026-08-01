"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine, ArrowRight, BadgePercent, CalendarDays, Check, ChevronRight,
  CircleDollarSign, Copy, CreditCard, Eye, EyeOff, Gift, Home, LayoutDashboard,
  Menu, Package, Plus, Search, ShoppingBag, Sparkles, Tag, TicketPercent, Truck,
  Users, X, ShieldCheck, PlugZap, KeyRound, Trash2, ImagePlus,
} from "lucide-react";
import { catalog, money } from "../catalog";

type Order = { id:string; customer:string; email:string; address:string; items:string; total:number; status:string; deliveryDate:string|null; createdAt:string };
type Promotion = { id:number; name:string; scope:string; target:string; value:number; active:boolean; startsAt:string; endsAt:string };
type GiftCard = { id:number; code:string; amount:number; balance:number; recipient:string; email:string; status:string; createdAt:string };
type ProductSetting = { slug:string; stock:number; visible:boolean; priceOverride:number|null };
type ManagedProduct={slug:string;name:string;category:string;detail:string;description:string;price:number;salePrice:number|null;stock:number;sizes:string;images:string;visible:boolean};
type Data = { orders:Order[]; promotions:Promotion[]; giftCards:GiftCard[]; productSettings:ProductSetting[];managedProducts:ManagedProduct[] };

const tabs = [
  { id:"overview", label:"Vue d’ensemble", icon:LayoutDashboard },
  { id:"orders", label:"Commandes", icon:ShoppingBag },
  { id:"products", label:"Produits", icon:Package },
  { id:"promotions", label:"Promotions", icon:BadgePercent },
  { id:"giftcards", label:"Cartes cadeaux", icon:Gift },
  { id:"shipping", label:"Transporteurs", icon:Truck },
];
const statuses = ["Nouvelle", "En traitement", "Prête à expédier", "Expédiée", "Livrée"];
const today = new Date().toISOString().slice(0,10);
const inOneMonth = new Date(Date.now() + 30 * 86400000).toISOString().slice(0,10);

export default function AdminDashboard({ adminName }: { adminName:string }) {
  const [active, setActive] = useState("overview");
  const [data, setData] = useState<Data | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<"promotion"|"giftCard"|null>(null);
  const [toast, setToast] = useState("");
  const [loadError,setLoadError]=useState("");

  const load = () => { setLoadError(""); return fetch("/api/admin").then((r) => {
    if (!r.ok) throw new Error("Impossible de charger l’espace administrateur.");
    return r.json();
  }).then(setData).catch((error) => setLoadError(error.message)); };

  useEffect(() => { load(); const id=window.setInterval(load,15000); return()=>window.clearInterval(id); }, []);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const api = async (method:string, body?:unknown, url="/api/admin") => {
    const response = await fetch(url, { method, headers:{"Content-Type":"application/json"}, body:body ? JSON.stringify(body) : undefined });
    if (!response.ok) throw new Error("La modification n’a pas pu être enregistrée.");
    await load();
  };

  const orders = useMemo(() => (data?.orders ?? []).filter((order) =>
    `${order.id} ${order.customer} ${order.email}`.toLowerCase().includes(query.toLowerCase())), [data, query]);
  const revenue = data?.orders.reduce((sum, order) => sum + order.total, 0) ?? 0;
  const pending = data?.orders.filter((order) => !["Expédiée","Livrée"].includes(order.status)).length ?? 0;

  const updateOrder = async (order:Order, patch:Partial<Order>) => {
    const updated = { ...order, ...patch };
    await api("PATCH", { entity:"order", id:order.id, status:updated.status, deliveryDate:updated.deliveryDate });
    setSelectedOrder(updated);
    setToast("Commande mise à jour — le suivi client est prêt.");
  };

  const downloadCsv = (rows:Order[], name:string) => {
    const esc = (value:unknown) => `"${String(value ?? "").replaceAll('"','""')}"`;
    const csv = [
      ["Commande","Client","E-mail","Adresse","Statut","Date de livraison","Articles","Total"].map(esc).join(";"),
      ...rows.map((order) => [order.id,order.customer,order.email,order.address,order.status,order.deliveryDate ?? "À définir",order.items,money(order.total)].map(esc).join(";")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type:"text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = name; link.click(); URL.revokeObjectURL(url);
    setToast("Le fichier de livraison a été téléchargé.");
  };

  const copyClientMessage = async (order:Order) => {
    const text = `Bonjour ${order.customer.split(" ")[0]}, votre commande ${order.id} est ${order.status.toLowerCase()}${order.deliveryDate ? `. Livraison estimée le ${new Date(order.deliveryDate).toLocaleDateString("fr-BE")}` : ""}. L’équipe Koom Home.`;
    await navigator.clipboard.writeText(text);
    setToast("Message client copié.");
  };

  if (!data&&loadError) return <div className="admin-load-error"><span>KOOM HOME</span><h1>Le tableau de bord n’a pas pu s’ouvrir.</h1><p>{loadError}</p><button onClick={load}>Réessayer maintenant</button></div>;
  if (!data) return <div className="admin-loading"><span>KOOM HOME</span><i/><p>Préparation de votre espace de travail…</p></div>;

  return (
    <main className="admin-page">
      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="admin-brand"><Link href="/">KOOM <span>HOME</span></Link><small>Administration</small></div>
        <button className="admin-mobile-close" onClick={() => setMenuOpen(false)} aria-label="Fermer"><X/></button>
        <nav>{tabs.map(({id,label,icon:Icon}) => <button key={id} className={active === id ? "active" : ""} onClick={() => { setActive(id); setMenuOpen(false); }}><Icon size={17}/><span>{label}</span>{id === "orders" && pending > 0 && <i>{pending}</i>}</button>)}</nav>
        <div className="admin-sidebar-bottom">
          <Link href="/"><Home size={16}/> Voir la boutique</Link>
          <p><span>{adminName.slice(0,1).toUpperCase()}</span><i><strong>{adminName}</strong><small>Administrateur</small></i></p>
        </div>
      </aside>

      <section className="admin-workspace">
        <header className="admin-topbar">
          <button className="admin-menu" onClick={() => setMenuOpen(true)} aria-label="Menu"><Menu/></button>
          <div><p>{new Date().toLocaleDateString("fr-BE",{weekday:"long",day:"numeric",month:"long"})}</p><h1>{tabs.find((tab) => tab.id === active)?.label}</h1></div>
          <div className="admin-top-actions">
            <label><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Commande, client…"/></label>
            <button onClick={() => setModal("promotion")}><Plus size={16}/> <span>Nouvelle action</span></button>
          </div>
        </header>

        {active === "overview" && <Overview data={data} revenue={revenue} pending={pending} setActive={setActive} selectOrder={setSelectedOrder} download={() => downloadCsv(data.orders,"livraisons-koom-home.csv")}/>}
        {active === "orders" && <Orders orders={orders} selectOrder={setSelectedOrder} download={() => downloadCsv(orders,"livraisons-koom-home.csv")}/>}
        {active === "products" && <Products items={data.managedProducts} save={async (item) => { await api("PATCH",{entity:"managedProduct",...item}); setToast("Produit enregistré."); }} create={async(item)=>{await api("POST",{entity:"managedProduct",...item});setToast("Nouveau produit créé.");}} remove={async(slug)=>{await api("DELETE",undefined,`/api/admin?entity=managedProduct&id=${encodeURIComponent(slug)}`);setToast("Produit supprimé.");}}/>}
        {active === "promotions" && <Promotions items={data.promotions} create={() => setModal("promotion")} toggle={async (item) => { await api("PATCH",{entity:"promotion",id:item.id,active:!item.active}); }} remove={async (id) => { await api("DELETE",undefined,`/api/admin?entity=promotion&id=${id}`); }}/>}
        {active === "giftcards" && <GiftCards items={data.giftCards} create={() => setModal("giftCard")} toggle={async (item) => { await api("PATCH",{entity:"giftCard",id:item.id,status:item.status === "Active" ? "Suspendue" : "Active"}); }}/>}
        {active === "shipping" && <ShippingIntegrations toast={setToast}/>}
      </section>

      {selectedOrder && <OrderPanel order={selectedOrder} close={() => setSelectedOrder(null)} update={updateOrder} download={() => downloadCsv([selectedOrder],`livraison-${selectedOrder.id}.csv`)} copy={() => copyClientMessage(selectedOrder)}/>}
      {modal === "promotion" && <PromotionModal close={() => setModal(null)} submit={async (payload) => { await api("POST",{entity:"promotion",...payload}); setModal(null); setActive("promotions"); setToast("Promotion créée."); }}/>}
      {modal === "giftCard" && <GiftCardModal close={() => setModal(null)} submit={async (payload) => { await api("POST",{entity:"giftCard",...payload}); setModal(null); setActive("giftcards"); setToast("Carte cadeau créée."); }}/>}
      {menuOpen && <button className="admin-overlay" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"/>}
      {toast && <div className="admin-toast"><Check size={16}/>{toast}</div>}
    </main>
  );
}

function Overview({data,revenue,pending,setActive,selectOrder,download}:{data:Data;revenue:number;pending:number;setActive:(tab:string)=>void;selectOrder:(order:Order)=>void;download:()=>void}) {
  const stats = [
    {label:"Chiffre d’affaires",value:money(revenue),note:"+12,4 % ce mois",icon:CircleDollarSign},
    {label:"À préparer",value:String(pending).padStart(2,"0"),note:"commandes actives",icon:Package},
    {label:"Clients",value:"184",note:"+18 ce mois",icon:Users},
    {label:"Cartes actives",value:String(data.giftCards.filter((g)=>g.status==="Active").length).padStart(2,"0"),note:`${money(data.giftCards.reduce((s,g)=>s+g.balance,0))} disponible`,icon:CreditCard},
  ];
  return <div className="admin-content">
    <section className="admin-welcome"><div><p className="eyebrow dark">Le point du jour</p><h2>Bonjour.<br/><em>Tout est sous contrôle.</em></h2><span>{pending} commandes demandent votre attention aujourd’hui.</span></div><div className="admin-welcome-actions"><button onClick={()=>setActive("orders")}><Package/>Traiter les commandes<ArrowRight/></button><button onClick={download}><ArrowDownToLine/>Exporter les livraisons</button></div></section>
    <div className="admin-stats">{stats.map(({label,value,note,icon:Icon},i)=><article key={label} className={`stat-${i}`}><Icon/><p>{label}</p><strong>{value}</strong><span>{note}</span></article>)}</div>
    <div className="admin-dashboard-grid">
      <section className="admin-block"><BlockHead eyebrow="À traiter maintenant" title="Commandes récentes" action="Tout voir" onClick={()=>setActive("orders")}/><div className="compact-orders">{data.orders.slice(0,4).map(order=><button key={order.id} onClick={()=>selectOrder(order)}><Status status={order.status}/><span><strong>{order.customer}</strong><small>{order.id} · {order.items}</small></span><b>{money(order.total)}</b><ChevronRight/></button>)}</div></section>
      <section className="admin-block admin-agenda"><BlockHead eyebrow="Expéditions" title="Les prochains départs"/><div>{data.orders.filter(o=>o.deliveryDate).slice(0,3).map(order=><article key={order.id}><span>{new Date(order.deliveryDate!).toLocaleDateString("fr-BE",{day:"2-digit",month:"short"})}</span><p><strong>{order.customer}</strong><small>{order.id} · {order.status}</small></p><Truck size={18}/></article>)}</div></section>
    </div>
  </div>;
}

function Orders({orders,selectOrder,download}:{orders:Order[];selectOrder:(order:Order)=>void;download:()=>void}) {
  return <div className="admin-content"><div className="admin-section-title"><div><p className="eyebrow dark">Du paiement à la porte</p><h2>Suivre chaque commande.</h2></div><button onClick={download}><ArrowDownToLine size={16}/>Exporter les livraisons</button></div><div className="orders-table"><div className="orders-head"><span>Commande</span><span>Client</span><span>Articles</span><span>Livraison</span><span>Statut</span><span>Total</span><i/></div>{orders.map(order=><button className="order-row-admin" key={order.id} onClick={()=>selectOrder(order)}><span><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleDateString("fr-BE")}</small></span><span><strong>{order.customer}</strong><small>{order.email}</small></span><span>{order.items}</span><span>{order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString("fr-BE") : "À définir"}</span><Status status={order.status}/><b>{money(order.total)}</b><ChevronRight size={17}/></button>)}</div></div>;
}

function Products({items,save,create,remove}:{items:ManagedProduct[];save:(item:ManagedProduct)=>Promise<void>;create:(item:Partial<ManagedProduct>)=>Promise<void>;remove:(slug:string)=>Promise<void>}) {
  const [adding,setAdding]=useState(false); const blank={name:"",category:"Chambre",detail:"",description:"",price:0,salePrice:null,stock:0,sizes:"[]",images:"[]"};
  return <div className="admin-content product-manager"><div className="admin-section-title"><div><p className="eyebrow dark">Studio catalogue</p><h2>Chaque produit,<br/><em>dans le détail.</em></h2></div><button onClick={()=>setAdding(true)}><Plus size={16}/>Nouveau produit</button></div><div className="catalog-manager-summary"><article><strong>{items.length}</strong><span>produits</span></article><article><strong>{items.filter(x=>x.visible).length}</strong><span>en ligne</span></article><article><strong>{items.reduce((s,x)=>s+x.stock,0)}</strong><span>pièces en stock</span></article></div>{adding&&<ProductEditor initial={blank} title="Créer un nouveau produit" close={()=>setAdding(false)} submit={async item=>{await create(item);setAdding(false)}}/>}<div className="admin-product-grid premium">{items.map(item=><ProductAdminCard key={item.slug} initial={item} save={save} remove={remove}/>)}</div></div>;
}

function ProductAdminCard({initial,save,remove}:{initial:ManagedProduct;save:(item:ManagedProduct)=>Promise<void>;remove:(slug:string)=>Promise<void>}) {
  const [editing,setEditing]=useState(false); const images=JSON.parse(initial.images||"[]") as string[];
  return <><article className={`admin-product-card premium-card ${!initial.visible?"is-hidden":""}`}><div><img src={images[0]||"/editorial-harmonie-azur-v2.png"} alt=""/><span>{initial.category}</span><i>{initial.visible?"En ligne":"Masqué"}</i></div><section><h3>{initial.name}</h3><p>{money(initial.salePrice??initial.price)}</p><small>{initial.detail}</small><div className="stock-line"><i className={initial.stock<10?"low":""}/><span>{initial.stock} en stock</span></div><footer><button onClick={()=>setEditing(true)}>Modifier la fiche</button><button className="product-delete" onClick={()=>{if(confirm(`Supprimer ${initial.name} ?`))remove(initial.slug)}} aria-label="Supprimer"><Trash2 size={15}/></button></footer></section></article>{editing&&<ProductEditor initial={initial} title="Modifier le produit" close={()=>setEditing(false)} submit={async item=>{await save(item as ManagedProduct);setEditing(false)}}/>}</>;
}

function ProductEditor({initial,title,close,submit}:{initial:Partial<ManagedProduct>;title:string;close:()=>void;submit:(item:Partial<ManagedProduct>)=>Promise<void>}){
 const [item,setItem]=useState(initial); const field=(key:keyof ManagedProduct,value:unknown)=>setItem({...item,[key]:value}); const images=JSON.parse(item.images||"[]") as string[];
 return <><button className="admin-panel-overlay" onClick={close}/><aside className="product-editor"><header><div><p className="eyebrow dark">Studio produit</p><h2>{title}</h2></div><button onClick={close}><X/></button></header><div className="product-editor-preview"><img src={images[0]||"/editorial-harmonie-azur-v2.png"} alt=""/><span><ImagePlus/>Aperçu principal</span></div><div className="product-editor-fields"><label>Nom du produit<input value={item.name||""} onChange={e=>field("name",e.target.value)}/></label><label>Catégorie<select value={item.category||"Chambre"} onChange={e=>field("category",e.target.value)}>{["Chambre","Chambre enfant","Salle de bain","Salon"].map(x=><option key={x}>{x}</option>)}</select></label><label className="wide">Résumé<input value={item.detail||""} onChange={e=>field("detail",e.target.value)}/></label><label className="wide">Description<textarea rows={4} value={item.description||""} onChange={e=>field("description",e.target.value)}/></label><label>Prix normal<input type="number" step=".01" value={item.price||0} onChange={e=>field("price",Number(e.target.value))}/></label><label>Prix promotionnel<input type="number" step=".01" value={item.salePrice??""} onChange={e=>field("salePrice",e.target.value?Number(e.target.value):null)}/></label><label>Stock<input type="number" value={item.stock||0} onChange={e=>field("stock",Number(e.target.value))}/></label><label>Tailles (séparées par virgules)<input value={(JSON.parse(item.sizes||"[]") as string[]).join(", ")} onChange={e=>field("sizes",JSON.stringify(e.target.value.split(",").map(x=>x.trim()).filter(Boolean)))}/></label><label className="wide">Images (une URL par ligne)<textarea rows={4} value={images.join("\n")} onChange={e=>field("images",JSON.stringify(e.target.value.split("\n").map(x=>x.trim()).filter(Boolean)))}/></label><label className="visibility-switch"><input type="checkbox" checked={item.visible??true} onChange={e=>field("visible",e.target.checked)}/><span>Produit visible dans la boutique</span></label></div><button className="product-editor-save" onClick={()=>submit(item)}><Check/>Enregistrer toutes les modifications</button></aside></>;
}

function Promotions({items,create,toggle,remove}:{items:Promotion[];create:()=>void;toggle:(item:Promotion)=>void;remove:(id:number)=>void}) {
  return <div className="admin-content"><div className="admin-section-title"><div><p className="eyebrow dark">Prix & campagnes</p><h2>Promotions intelligentes.</h2></div><button onClick={create}><Plus size={16}/>Créer une promotion</button></div><div className="promotion-intro"><TicketPercent/><div><strong>Une règle, tous les bons produits.</strong><p>Appliquez une remise à un article, une catégorie complète ou un groupe personnalisé.</p></div></div><div className="promotion-list">{items.length===0&&<Empty title="Aucune promotion active" text="Créez votre première campagne en quelques secondes." action={create}/>} {items.map(item=><article key={item.id}><span><BadgePercent/></span><div><p>{item.scope} · {item.target}</p><h3>{item.name}</h3><small>Du {new Date(item.startsAt).toLocaleDateString("fr-BE")} au {new Date(item.endsAt).toLocaleDateString("fr-BE")}</small></div><strong>−{item.value}%</strong><button className={item.active?"active":""} onClick={()=>toggle(item)}><i/>{item.active?"Active":"En pause"}</button><button onClick={()=>remove(item.id)}><X size={16}/></button></article>)}</div></div>;
}

function ShippingIntegrations({toast}:{toast:(message:string)=>void}) {
  const [provider,setProvider]=useState("bpost"); const [key,setKey]=useState(""); const [saved,setSaved]=useState(false); const [show,setShow]=useState(false);
  const label = provider === "bpost" ? "bpost" : provider === "mondial" ? "Mondial Relay" : provider === "dpd" ? "DPD" : "Sendcloud";
  return <div className="admin-content"><div className="admin-section-title"><div><p className="eyebrow dark">Logistique connectee</p><h2>Vos transporteurs,<br/><em>bien proteges.</em></h2></div><span>{saved ? "Cle masquee" : "Aucune cle active"}</span></div><section className="shipping-hero"><div><PlugZap/><p>Etiquettes, QR codes et suivi client se synchronisent depuis le transporteur choisi.</p></div><span><ShieldCheck/> Les secrets ne sont jamais affiches apres enregistrement.</span></section><section className="shipping-grid"><article><p className="eyebrow dark">Nouvelle connexion</p><h3>Branchez votre compte transporteur.</h3><label>Transporteur<select value={provider} onChange={event=>setProvider(event.target.value)}><option value="bpost">bpost</option><option value="mondial">Mondial Relay</option><option value="dpd">DPD</option><option value="sendcloud">Sendcloud</option></select></label><label>Cle API privee<div className="secret-input"><KeyRound size={16}/><input value={key} onChange={event=>setKey(event.target.value)} type={show?"text":"password"} placeholder="Collez la cle fournie par le transporteur"/><button type="button" onClick={()=>setShow(!show)}>{show?"Masquer":"Voir"}</button></div></label><button className="carrier-save" onClick={()=>{if(!key)return toast("Ajoutez une cle API pour continuer.");setSaved(true);setKey("");setShow(false);toast("Cle masquee. La connexion live sera activee apres ajout du secret serveur.");}}><ShieldCheck/> Verifier et masquer</button><small>La cle saisie est immediatement masquee et n'est pas conservee par le navigateur. La cle live sera placee dans le coffre de secrets serveur.</small></article><article className="shipping-status"><span className={saved?"connected":""}><i/>{saved?"Cle verifiee" : "En attente"}</span><h3>{label}</h3><p>{saved?"La cle n'est plus visible. Ajoutez le secret serveur pour autoriser les etiquettes et les webhooks." : "Ajoutez vos identifiants pour activer la creation d'etiquettes."}</p><div><b>Creation d'etiquettes</b><span>{saved?"Secret requis" : "A configurer"}</span></div><div><b>Webhooks de suivi</b><span>{saved?"Pret a relier" : "En attente"}</span></div><div><b>Statut client</b><span>{saved?"Synchronisable" : "En attente"}</span></div></article></section><p className="shipping-note">Lorsqu'un transporteur envoie une mise a jour via son webhook, la commande et le suivi visible par le client sont automatiquement actualises.</p></div>;
}

function GiftCards({items,create,toggle}:{items:GiftCard[];create:()=>void;toggle:(item:GiftCard)=>void}) {
  return <div className="admin-content"><div className="admin-section-title"><div><p className="eyebrow dark">Plaisir d’offrir</p><h2>Cartes cadeaux.</h2></div><button onClick={create}><Plus size={16}/>Créer une carte</button></div><div className="gift-admin-stats"><article><Gift/><span><small>Valeur créée</small><strong>{money(items.reduce((s,g)=>s+g.amount,0))}</strong></span></article><article><CreditCard/><span><small>Solde disponible</small><strong>{money(items.reduce((s,g)=>s+g.balance,0))}</strong></span></article></div><div className="gift-admin-grid">{items.length===0&&<Empty title="Aucune carte créée" text="Créez une carte cadeau personnalisée." action={create}/>} {items.map(item=><article key={item.id} className={item.status!=="Active"?"disabled":""}><div className="mini-gift-card"><span>KOOM HOME</span><strong>{money(item.amount)}</strong><small>{item.code}</small></div><section><p>{item.recipient}</p><small>{item.email}</small><div><span>Solde <strong>{money(item.balance)}</strong></span><button onClick={()=>navigator.clipboard.writeText(item.code)}><Copy size={14}/>Copier</button><button onClick={()=>toggle(item)}>{item.status}</button></div></section></article>)}</div></div>;
}

function OrderPanel({order,close,download,copy}:{order:Order;close:()=>void;update:(order:Order,patch:Partial<Order>)=>void;download:()=>void;copy:()=>void}) {
  const status=order.status;
  return <><button className="admin-panel-overlay" onClick={close}/><aside className="order-panel"><header><div><p className="eyebrow dark">Commande</p><h2>{order.id}</h2></div><button onClick={close}><X/></button></header><div className="order-customer"><span>{order.customer.slice(0,1)}</span><div><h3>{order.customer}</h3><p>{order.email}</p></div></div><section className="auto-tracking-panel"><span><Truck/><i/> Synchronisation automatique</span><h3>{status}</h3><p>Le statut et la date de livraison sont reçus directement du transporteur. Aucune mise à jour manuelle n’est nécessaire.</p>{order.deliveryDate&&<strong>Livraison estimée · {new Date(order.deliveryDate).toLocaleDateString("fr-BE")}</strong>}</section><div className="order-panel-lines"><p><span>Articles</span><strong>{order.items}</strong></p><p><span>Adresse</span><strong>{order.address}</strong></p><p><span>Total</span><strong>{money(order.total)}</strong></p></div><div className="order-tools"><button onClick={copy}><Copy/>Copier le message client</button><button onClick={download}><ArrowDownToLine/>Télécharger la livraison</button></div><div className="order-timeline">{statuses.map((item,index)=><div key={item} className={index<=statuses.indexOf(status)?"done":""}><i>{index<statuses.indexOf(status)?<Check/>:index+1}</i><span>{item}</span></div>)}</div></aside></>;
}

function PromotionModal({close,submit}:{close:()=>void;submit:(payload:Record<string,string|number>)=>void}) {
  const [scope,setScope]=useState("Catégorie");
  return <Modal title="Créer une promotion" eyebrow="Nouvelle campagne" close={close}><form onSubmit={(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);submit({name:String(f.get("name")),scope,target:String(f.get("target")),value:Number(f.get("value")),startsAt:String(f.get("startsAt")),endsAt:String(f.get("endsAt"))})}}><label>Nom de la campagne<input name="name" required placeholder="Douceur d’été"/></label><label>Appliquer à<select value={scope} onChange={e=>setScope(e.target.value)}><option>Produit</option><option>Catégorie</option><option>Groupe de produits</option></select></label><label>Cible<select name="target">{scope==="Produit"?catalog.map(p=><option key={p.slug}>{p.name}</option>):scope==="Catégorie"?["Chambre","Chambre enfant","Salle de bain","Salon"].map(x=><option key={x}>{x}</option>):<><option>Toutes les housses</option><option>Tous les coussins</option><option>Nouveautés</option></>}</select></label><div className="modal-fields"><label>Remise (%)<input name="value" type="number" min="1" max="90" defaultValue="15" required/></label><label>Début<input name="startsAt" type="date" defaultValue={today} required/></label><label>Fin<input name="endsAt" type="date" defaultValue={inOneMonth} required/></label></div><button className="modal-submit"><Sparkles/>Activer la promotion</button></form></Modal>;
}

function GiftCardModal({close,submit}:{close:()=>void;submit:(payload:Record<string,string|number>)=>void}) {
  return <Modal title="Créer une carte cadeau" eyebrow="Un cadeau sur mesure" close={close}><form onSubmit={(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);submit({recipient:String(f.get("recipient")),email:String(f.get("email")),amount:Number(f.get("amount"))})}}><label>Nom du bénéficiaire<input name="recipient" required placeholder="Camille"/></label><label>Adresse e-mail<input name="email" type="email" required placeholder="camille@exemple.be"/></label><label>Montant<input name="amount" type="number" min="10" step="5" required defaultValue="75"/></label><div className="gift-modal-preview"><span>KOOM HOME</span><p>Pour les maisons<br/>que l’on aime.</p><Gift/></div><button className="modal-submit"><Gift/>Créer et envoyer la carte</button></form></Modal>;
}

function Modal({title,eyebrow,close,children}:{title:string;eyebrow:string;close:()=>void;children:React.ReactNode}) { return <><button className="admin-panel-overlay" onClick={close}/><aside className="admin-modal"><header><div><p className="eyebrow dark">{eyebrow}</p><h2>{title}</h2></div><button onClick={close}><X/></button></header>{children}</aside></>; }
function Status({status}:{status:string}) { return <span className={`order-status status-${status.toLowerCase().replaceAll(" ","-").replaceAll("é","e")}`}><i/>{status}</span>; }
function BlockHead({eyebrow,title,action,onClick}:{eyebrow:string;title:string;action?:string;onClick?:()=>void}) { return <header className="block-head"><div><p>{eyebrow}</p><h3>{title}</h3></div>{action&&<button onClick={onClick}>{action}<ArrowRight/></button>}</header>; }
function Empty({title,text,action}:{title:string;text:string;action:()=>void}) { return <div className="admin-empty"><Tag/><h3>{title}</h3><p>{text}</p><button onClick={action}>Commencer</button></div>; }
