"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CreditCard,
  Download,
  FileText,
  Gift,
  Heart,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import { catalog, money } from "../catalog";

const tabs = [
  { id: "apercu", label: "Vue d'ensemble", icon: UserRound },
  { id: "commandes", label: "Commandes", icon: Package },
  { id: "favoris", label: "Favoris", icon: Heart },
  { id: "adresses", label: "Adresses", icon: MapPin },
  { id: "paiement", label: "Paiement", icon: CreditCard },
  { id: "cadeaux", label: "Cartes cadeau", icon: Gift },
  { id: "securite", label: "Securite", icon: ShieldCheck },
  { id: "preferences", label: "Preferences", icon: Settings },
];

const orders = [
  { id: "KH-260718", status: "En preparation", date: "28 juillet 2026", delivery: "2 aout 2026", product: catalog[1], total: catalog[1].salePrice ?? catalog[1].price, step: 2 },
  { id: "KH-260612", status: "Livree", date: "12 juin 2026", delivery: "15 juin 2026", product: catalog[4], total: catalog[4].price * 2, step: 4 },
  { id: "KH-260521", status: "Livree", date: "21 mai 2026", delivery: "24 mai 2026", product: catalog[7], total: catalog[7].price, step: 4 },
];

const favoriteProducts = [catalog[2], catalog[12], catalog[21], catalog[8]].filter(Boolean);
const steps = ["Confirmee", "Preparation", "Expedition", "Livree"];

export default function AccountPage() {
  const [tab, setTab] = useState("apercu");

  return (
    <main className="account-page">
      <header className="account-header">
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="account-header-actions">
          <Link href="/login" className="account-login-pill">Connexion</Link>
          <Link href="/" className="account-back"><ArrowLeft size={15}/> Retour boutique</Link>
        </div>
      </header>

      <div className="account-layout">
        <aside className="account-sidebar">
          <div className="account-avatar">AM</div>
          <div className="account-name">
            <p>Compte client</p>
            <h1>Amelie</h1>
            <span>amelie@exemple.be</span>
          </div>
          <nav aria-label="Tableau de bord client">
            {tabs.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}>
                  <Icon size={17}/><span>{item.label}</span><i/>
                </button>
              );
            })}
          </nav>
          <Link href="/login" className="account-logout"><LogOut size={14}/> Se deconnecter</Link>
        </aside>

        <section className="account-content">
          {tab === "apercu" && <Overview setTab={setTab} />}
          {tab === "commandes" && <Orders />}
          {tab === "favoris" && <Favorites />}
          {tab === "adresses" && <Addresses />}
          {tab === "paiement" && <Payments />}
          {tab === "cadeaux" && <GiftCards />}
          {tab === "securite" && <Security />}
          {tab === "preferences" && <Preferences />}
        </section>
      </div>
    </main>
  );
}

function Overview({ setTab }: { setTab: (tab: string) => void }) {
  const [giftBalance,setGiftBalance]=useState(0);
  useEffect(()=>{fetch("/api/wallet?email=amelie@exemple.be").then(r=>r.json()).then(data=>setGiftBalance(Number(data.balance||0))).catch(()=>{});},[]);
  return (
    <>
      <AccountTitle eyebrow="Votre espace Koom" title={<>Votre maison,<br/><em>en un regard.</em></>} number="01" />
      <div className="account-stats">
        <article><span>03</span><p>Commandes</p><small>Historique complet</small></article>
        <article><span>04</span><p>Favoris</p><small>Pieces gardees</small></article>
        <article className="gift-balance-stat" onClick={()=>setTab("cadeaux")}><span>{money(giftBalance)}</span><p>Solde cadeau</p><small>Ajouter ou utiliser un code</small></article>
      </div>
      <div className="account-summary-grid">
        <div className="account-block">
          <div className="account-block-head">
            <div><p className="eyebrow dark">Derniere commande</p><h3>Votre linge est prepare avec soin.</h3></div>
            <button onClick={() => setTab("commandes")}>Suivre <ArrowRight size={14}/></button>
          </div>
          <OrderCard order={orders[0]} />
        </div>
        <div className="account-mini-panel">
          <Bell size={22}/>
          <h3>Vos alertes sont calmes.</h3>
          <p>On vous previendra uniquement pour les suivis importants, les retours et les collections que vous aimez vraiment.</p>
          <button onClick={() => setTab("preferences")}>Regler mes alertes</button>
        </div>
      </div>
      <div className="account-actions">
        <button onClick={() => setTab("adresses")}><MapPin/> Adresse principale</button>
        <button onClick={() => setTab("paiement")}><CreditCard/> Moyen de paiement</button>
        <button onClick={() => setTab("cadeaux")}><Gift/> Utiliser un code cadeau</button>
      </div>
    </>
  );
}

function Orders() {
  const [selected, setSelected] = useState<(typeof orders)[number] | null>(null);
  return (
    <AccountSection eyebrow="Vos achats" title="Chaque commande, lisible en un instant.">
      <div className="order-list">
        {orders.map((order) => (
          <div className="order-row rich" key={order.id}>
            <span>{order.id}<small>{order.date}</small></span>
            <img src={order.product.images[0]} alt=""/>
            <div>
              <h3>{order.product.name}</h3>
              <p>{order.status} · livraison {order.delivery}</p>
              <div className="account-track">{steps.map((step, index) => <i key={step} className={index < order.step ? "done" : ""}/>)}</div>
            </div>
            <strong>{money(order.total)}</strong>
            <button onClick={() => setSelected(order)}>Details <ArrowRight size={13}/></button>
          </div>
        ))}
      </div>
      <div className="account-help-strip"><Truck/><p>Besoin d'un retour ou d'un changement d'adresse ? Le service client peut reprendre le relais depuis chaque commande.</p></div>
      {selected && <OrderModal order={selected} close={() => setSelected(null)} />}
    </AccountSection>
  );
}

function Favorites() {
  return (
    <AccountSection eyebrow="Votre selection" title="Vos coups de coeur, prets a revenir au panier.">
      <div className="account-favorites">
        {favoriteProducts.map((item) => (
          <Link href={`/produit/${item.slug}`} key={item.slug}>
            <div><img src={item.images[0]} alt={item.name}/><button aria-label="Retirer des favoris"><Heart fill="currentColor" size={16}/></button></div>
            <h3>{item.name}</h3>
            <span>{money(item.salePrice ?? item.price)}</span>
          </Link>
        ))}
      </div>
    </AccountSection>
  );
}

function Addresses() {
  return (
    <AccountSection eyebrow="Livraison" title="Vos lieux familiers, sans friction.">
      <div className="address-grid">
        <article className="active"><span>Par defaut</span><h3>Chez moi</h3><p>Amelie Martin<br/>18 rue des Tisserands<br/>1000 Bruxelles<br/>Belgique</p><button>Modifier</button></article>
        <article><span>Facturation</span><h3>Bureau</h3><p>Koom Studio<br/>Avenue Louise 231<br/>1050 Bruxelles<br/>Belgique</p><button>Modifier</button></article>
        <button className="add-address"><Plus/><span>Ajouter une adresse</span></button>
      </div>
    </AccountSection>
  );
}

function Payments() {
  const [adding, setAdding] = useState(false);
  const [card, setCard] = useState("Visa se terminant par 4821");
  return (
    <AccountSection eyebrow="Paiement" title="Vos moyens de paiement restent bien ranges.">
      <div className="payment-grid">
        <article className="payment-card"><CreditCard/><span>Carte principale</span><h3>{card}</h3><p>Expire 08/28 · utilisee pour les commandes rapides</p><button onClick={() => setAdding(true)}>Mettre a jour</button></article>
        <article className="payment-card muted"><ShieldCheck/><span>Protection</span><h3>Paiement securise</h3><p>Aucune donnee complete de carte n'est visible dans votre espace client.</p><button onClick={() => setAdding(true)}>Ajouter une carte</button></article>
      </div>
      {adding && <CardModal close={() => setAdding(false)} save={(digits) => { setCard(`Carte se terminant par ${digits}`); setAdding(false); }} />}
    </AccountSection>
  );
}

function CardModal({ close, save }: { close: () => void; save: (digits: string) => void }) {
  const [number, setNumber] = useState("");
  return <div className="account-modal-backdrop" onClick={close}><form className="account-card-modal" onClick={(event) => event.stopPropagation()} onSubmit={(event) => { event.preventDefault(); save(number.slice(-4).padStart(4, "0")); }}><button type="button" className="modal-close" onClick={close}><X size={18}/></button><p className="eyebrow dark">Paiement securise</p><h2>Ajoutez une carte<br/><em>en douceur.</em></h2><label>Numero de carte<input required inputMode="numeric" minLength={12} value={number} onChange={(event) => setNumber(event.target.value.replace(/\D/g, ""))} placeholder="0000 0000 0000 0000"/></label><div className="card-form-row"><label>Expiration<input required placeholder="MM / AA"/></label><label>CVC<input required inputMode="numeric" placeholder="123"/></label></div><button className="card-save" type="submit"><ShieldCheck size={16}/> Enregistrer ma carte</button><small>Aucune donnee bancaire n'est envoyee ni stockee dans cette demonstration.</small></form></div>;
}

function GiftCards() {
  const [balance,setBalance]=useState(0); const [code,setCode]=useState(""); const [notice,setNotice]=useState("");
  const refresh=()=>fetch("/api/wallet?email=amelie@exemple.be").then(r=>r.json()).then(data=>setBalance(Number(data.balance||0))).catch(()=>{});
  useEffect(refresh,[]);
  const redeem=async()=>{setNotice("");const response=await fetch("/api/wallet",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"redeem",code,email:"amelie@exemple.be"})});const data=await response.json();if(!response.ok)return setNotice(data.error||"Carte invalide.");setCode("");await refresh();setNotice("Carte ajoutée à votre solde Koom.");};
  return (
    <AccountSection eyebrow="Cartes cadeau" title="Votre solde Koom Home.">
      <div className="account-gift-grid">
        <article className="account-gift-card wallet-card"><span>SOLDE DISPONIBLE</span><strong>{money(balance)}</strong><small>Utilisable en une ou plusieurs fois</small></article>
        <div className="account-mini-panel gift">
          <Gift size={24}/>
          <h3>Ajouter une carte cadeau.</h3>
          <p>Saisissez son code : son montant rejoint immédiatement votre solde.</p>
          <div className="gift-redeem"><input value={code} onChange={event=>setCode(event.target.value.toUpperCase())} placeholder="KH-GIFT-0000"/><button onClick={redeem} disabled={!code.trim()}>Ajouter</button></div>
          {notice&&<small className="gift-notice">{notice}</small>}
          <Link href="/carte-cadeau">Offrir une carte cadeau</Link>
        </div>
      </div>
    </AccountSection>
  );
}

function Security() {
  return (
    <AccountSection eyebrow="Securite" title="Votre compte reste simple et protege.">
      <div className="security-list">
        <article><KeyRound/><div><h3>Mot de passe</h3><p>Derniere mise a jour il y a 28 jours.</p></div><button>Modifier</button></article>
        <article><ShieldCheck/><div><h3>Verification en deux etapes</h3><p>Ajoutez une confirmation par e-mail pour les connexions sensibles.</p></div><button>Activer</button></article>
        <article><Check/><div><h3>Sessions actives</h3><p>1 appareil connecte actuellement a Bruxelles.</p></div><button>Voir</button></article>
      </div>
    </AccountSection>
  );
}

function Preferences() {
  return (
    <AccountSection eyebrow="Vos choix" title="Un espace a votre rythme.">
      <div className="preference-list">
        {["Recevoir la lettre Koom", "Nouveautes et collections", "Conseils matieres et entretien", "Alertes de retour en stock"].map((label, index) => (
          <label key={label}>
            <span><strong>{label}</strong><small>{index === 0 ? "Une a deux fois par mois." : "Des nouvelles choisies, jamais trop."}</small></span>
            <input type="checkbox" defaultChecked={index < 3}/><i/>
          </label>
        ))}
      </div>
    </AccountSection>
  );
}

function OrderCard({ order }: { order: (typeof orders)[number] }) {
  return (
    <div className="order-card">
      <img src={order.product.images[0]} alt={order.product.name}/>
      <div><span>Commande {order.id}</span><h4>{order.product.name}</h4><p>{order.status} · livraison estimee le {order.delivery}</p><div className="order-progress"><i/><i/><i/><i/></div></div>
      <strong>{money(order.total)}</strong>
    </div>
  );
}

function AccountTitle({ eyebrow, title, number }: { eyebrow: string; title: React.ReactNode; number?: string }) {
  return <div className="account-title"><div><p className="eyebrow dark">{eyebrow}</p><h2>{title}</h2></div>{number && <span className="account-number">{number}</span>}</div>;
}

function AccountSection({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return <><AccountTitle eyebrow={eyebrow} title={title}/>{children}</>;
}

function OrderModal({ order, close }: { order: (typeof orders)[number]; close: () => void }) {
  const invoice = () => {
    const page = `<!doctype html><html><head><title>Facture ${order.id}</title><style>body{margin:0;background:#f4f0e8;color:#29221d;font-family:Arial}.sheet{max-width:760px;margin:auto;padding:58px}.top{display:flex;justify-content:space-between;border-bottom:1px solid #d4c5b5;padding-bottom:35px}.brand{font:27px Georgia;letter-spacing:4px}.tag{color:#9a604b;font-size:10px;letter-spacing:2px}.title{font:48px Georgia;margin:52px 0 12px}.row{display:flex;justify-content:space-between;padding:18px 0;border-bottom:1px solid #dfd4c9}.total{margin-top:32px;padding:25px;border-radius:26px;background:#3a2d24;color:white;font:28px Georgia}.note{margin-top:45px;color:#776d64;font-size:12px;line-height:1.6}</style></head><body><main class="sheet"><header class="top"><b class="brand">KOOM HOME</b><span class="tag">FACTURE ${order.id}</span></header><h1 class="title">Merci pour votre<br>maison.</h1><p>Commande du ${order.date}<br>Livraison ${order.delivery}</p><div class="row"><span><b>${order.product.name}</b><br><small>Quantite 1</small></span><b>${money(order.total)}</b></div><div class="row"><span>Livraison</span><span>Offerte</span></div><div class="total">Total regle <span style="float:right">${money(order.total)}</span></div><p class="note">Koom Home, Bruxelles<br>Une maison qui vous ressemble.</p></main></body></html>`;
    const win = window.open("", "_blank"); if (win) { win.document.write(page); win.document.close(); win.print(); }
  };
  return <div className="account-modal-backdrop" onClick={close}><article className="account-order-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={close}><X size={18}/></button><p className="eyebrow dark">Commande {order.id}</p><h2>{order.product.name}</h2><img src={order.product.images[0]} alt=""/><div className="modal-order-meta"><span>Statut <b>{order.status}</b></span><span>Livraison <b>{order.delivery}</b></span><span>Total <b>{money(order.total)}</b></span></div><div className="invoice-callout"><FileText/><div><strong>Votre facture Koom Home</strong><p>Prete a etre enregistree au format PDF.</p></div><button onClick={invoice}><Download size={15}/> Facture PDF</button></div></article></div>;
}
