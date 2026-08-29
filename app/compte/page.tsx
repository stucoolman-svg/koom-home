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
  Menu,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Settings,
  ShieldCheck,
  Truck,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { catalog, money } from "../catalog";
import QRCode from "qrcode";

const tabs = [
  { id: "apercu", label: "Vue d'ensemble", icon: UserRound },
  { id: "commandes", label: "Commandes", icon: Package },
  { id: "favoris", label: "Favoris", icon: Heart },
  { id: "adresses", label: "Adresses", icon: MapPin },
  { id: "paiement", label: "Paiement", icon: CreditCard },
  { id: "cadeaux", label: "Carte Koom Home", icon: Gift },
  { id: "fidelite", label: "Fidélité", icon: Trophy },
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
  const [menuOpen,setMenuOpen]=useState(false);
  const [logoutOpen,setLogoutOpen]=useState(false);
  useEffect(() => { if (!window.localStorage.getItem("koom-account-email")) window.location.replace("/login?return_to=/compte"); }, []);
  const logout = () => { window.localStorage.removeItem("koom-account-email"); window.dispatchEvent(new Event("koom-auth")); window.location.assign("/"); };

  return (
    <main className="account-page">
      <header className="account-header">
        <button className="account-mobile-menu" onClick={()=>setMenuOpen(true)} aria-label="Ouvrir le menu du compte"><Menu size={19}/></button>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="account-header-actions">
          <span className="account-profile-chip"><b>AM</b><span>Amélie<small>Mon compte</small></span></span>
          <Link href="/" className="account-back"><ArrowLeft size={15}/> Retour boutique</Link>
        </div>
      </header>

      <div className="account-layout">
        <aside className={`account-sidebar ${menuOpen ? "open" : ""}`}>
          <button className="account-mobile-close" onClick={()=>setMenuOpen(false)} aria-label="Fermer le menu"><X size={19}/></button>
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
                <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => { setTab(item.id); setMenuOpen(false); }}>
                  <Icon size={17}/><span>{item.label}</span><i/>
                </button>
              );
            })}
          </nav>
          <button className="account-logout" onClick={()=>setLogoutOpen(true)}><LogOut size={14}/> Se deconnecter</button>
        </aside>
        {menuOpen&&<button className="account-mobile-overlay" onClick={()=>setMenuOpen(false)} aria-label="Fermer le menu"/>}

        <section className="account-content">
          {tab === "apercu" && <Overview setTab={setTab} />}
          {tab === "commandes" && <Orders />}
          {tab === "favoris" && <Favorites />}
          {tab === "adresses" && <Addresses />}
          {tab === "paiement" && <Payments />}
          {tab === "cadeaux" && <GiftCards />}
          {tab === "fidelite" && <Loyalty />}
          {tab === "securite" && <Security />}
          {tab === "preferences" && <Preferences />}
        </section>
      </div>
      {logoutOpen&&<LogoutConfirm close={()=>setLogoutOpen(false)} confirm={logout}/>} 
    </main>
  );
}

function Loyalty(){
  const [points,setPoints]=useState(680); const [notice,setNotice]=useState(""); const [earned,setEarned]=useState<{name:string;code:string}[]>([]);
  useEffect(()=>{const stored=Number(window.localStorage.getItem("koom-loyalty-points"));if(Number.isFinite(stored)&&stored>0)setPoints(stored);try{setEarned(JSON.parse(window.localStorage.getItem("koom-loyalty-rewards")||"[]"));}catch{}},[]);
  const rewards=[{name:"Livraison offerte sur votre prochaine commande",cost:900,code:"KOOM-LIVRE"},{name:"Une paire de taies assorties offerte",cost:2200,code:"TAIES-KOOM"},{name:"25 € offerts dès 120 € d’achat",cost:4000,code:"DOUCEUR-25"},{name:"50 € offerts sur une parure complète",cost:7500,code:"PARURE-50"}]; const next=rewards.find(reward=>reward.cost>points)??rewards[rewards.length-1];
  const redeem=(reward:{name:string;cost:number;code:string})=>{if(points<reward.cost){setNotice(`Il vous manque ${reward.cost-points} points pour cette récompense.`);return;}if(earned.some(item=>item.code===reward.code)){setNotice("Cette récompense est déjà disponible dans vos avantages.");return;}const value=points-reward.cost;const nextEarned=[...earned,{name:reward.name,code:reward.code}];setPoints(value);setEarned(nextEarned);window.localStorage.setItem("koom-loyalty-points",String(value));window.localStorage.setItem("koom-loyalty-rewards",JSON.stringify(nextEarned));setNotice(`Code ${reward.code} ajouté à vos avantages.`);};
  return <AccountSection eyebrow="Koom fidélité" title="Les douceurs se méritent."><div className="loyalty-card"><span>KOOM CLUB · NIVEAU MAISON</span><strong>{points}<small> points</small></strong><p>1 point est gagné tous les 2 € dépensés sur une commande livrée. Les retours ne rapportent pas de points.</p><div><i style={{width:`${Math.min(100,Math.round(points/next.cost*100))}%`}}/></div><b>{next.cost-points>0?`Encore ${next.cost-points} points avant ${next.name.toLowerCase()}.`:"Vous avez atteint le prochain palier."}</b></div><div className="loyalty-rewards">{rewards.map((reward,index)=>{const unlocked=points>=reward.cost;const owned=earned.some(item=>item.code===reward.code);return <article key={reward.code} className={unlocked?"unlocked":""}><span>0{index+1}</span><div><h3>{reward.name}</h3><p>{reward.cost.toLocaleString("fr-BE")} points requis · récompense unique</p></div><button onClick={()=>redeem(reward)}>{owned?"Obtenu":unlocked?"Débloquer":"Verrouillé"}</button></article>})}</div>{earned.length>0&&<div className="loyalty-earned"><p>Mes avantages disponibles</p>{earned.map(item=><article key={item.code}><span>{item.name}</span><b>{item.code}</b><button onClick={()=>navigator.clipboard?.writeText(item.code)}>Copier</button></article>)}</div>}{notice&&<p className="account-feedback">{notice}</p>}<p className="loyalty-note">Les points sont crédités après la livraison d’une commande. Ils ne s’achètent pas et les avantages fidélité ne se cumulent pas avec les promotions en cours.</p></AccountSection>;
}

function LogoutConfirm({close,confirm}:{close:()=>void;confirm:()=>void}){return <div className="logout-backdrop" role="dialog" aria-modal="true"><section className="logout-confirm"><LogOut/><p className="eyebrow dark">Déconnexion</p><h2>Vous êtes sûr de vouloir<br/><em>vous déconnecter ?</em></h2><p>Vous pourrez retrouver votre compte Koom Home à tout moment.</p><div><button onClick={close}>Rester connecté</button><button onClick={confirm}>Se déconnecter</button></div></section></div>}

function Overview({ setTab }: { setTab: (tab: string) => void }) {
  const [giftBalance,setGiftBalance]=useState(0);
  useEffect(()=>{fetch("/api/wallet?email=amelie@exemple.be").then(r=>r.json()).then(data=>setGiftBalance(Number(data.balance||0))).catch(()=>{});},[]);
  return (
    <>
      <AccountTitle eyebrow="Votre espace Koom" title={<>Votre maison,<br/><em>en un regard.</em></>} number="01" />
      <div className="account-stats">
        <article><span>03</span><p>Commandes</p><small>Historique complet</small></article>
        <article><span>04</span><p>Favoris</p><small>Pieces gardees</small></article>
        <article className="gift-balance-stat" onClick={()=>setTab("cadeaux")}><span>{money(giftBalance)}</span><p>Ma carte Koom</p><small>Ajouter un code ou payer avec</small></article>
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
        <button onClick={() => setTab("cadeaux")}><Gift/> Ma carte Koom Home</button>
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
            <button type="button" onClick={() => setSelected(order)} aria-label={`Voir le détail de la commande ${order.id}`}>Détails <ArrowRight size={13}/></button>
          </div>
        ))}
      </div>
      <div className="account-help-strip"><Truck/><p>Besoin d'un retour ou d'un changement d'adresse ? Le service client peut reprendre le relais depuis chaque commande.</p></div>
      {selected && <OrderModal order={selected} close={() => setSelected(null)} />}
    </AccountSection>
  );
}

function Favorites() {
  const [favorites,setFavorites]=useState(favoriteProducts);
  return (
    <AccountSection eyebrow="Votre selection" title="Vos coups de cœur, prêts pour le panier.">
      <div className="account-favorites">
        {favorites.map((item) => (
          <Link href={`/produit/${item.slug}`} key={item.slug}>
            <div><img src={item.images[0]} alt={item.name}/><button aria-label="Retirer des favoris" onClick={(event)=>{event.preventDefault();setFavorites(favorites.filter(favorite=>favorite.slug!==item.slug));}}><Heart fill="currentColor" size={16}/></button></div>
            <h3>{item.name}</h3>
            <span>{money(item.salePrice ?? item.price)}</span>
          </Link>
        ))}
      </div>
    </AccountSection>
  );
}

function Addresses() {
  const [adding,setAdding]=useState(false); const [editing,setEditing]=useState<"primary"|"billing">("primary"); const [saved,setSaved]=useState(""); const [newAddress,setNewAddress]=useState<{name:string;street:string;city:string}|null>(null); const [primary,setPrimary]=useState({name:"Chez moi",street:"18 rue des Tisserands",city:"1000 Bruxelles"}); const [billing,setBilling]=useState({name:"Bureau",street:"Avenue Louise 231",city:"1050 Bruxelles"});
  useEffect(()=>{const value=window.localStorage.getItem("koom-primary-address");const billingValue=window.localStorage.getItem("koom-billing-address");if(value)try{setPrimary(JSON.parse(value));}catch{}if(billingValue)try{setBilling(JSON.parse(billingValue));}catch{}},[]);
  return (
    <AccountSection eyebrow="Livraison" title="Vos lieux familiers, sans friction.">
      <div className="address-grid">
        <article className="active"><span>Par defaut</span><h3>{primary.name}</h3><p>Amelie Martin<br/>{primary.street}<br/>{primary.city}<br/>Belgique</p><button onClick={()=>{setEditing("primary");setAdding(true)}}>Modifier</button></article>
        <article><span>Facturation</span><h3>{billing.name}</h3><p>Koom Studio<br/>{billing.street}<br/>{billing.city}<br/>Belgique</p><button onClick={()=>{setEditing("billing");setAdding(true)}}>Modifier</button></article>
        {newAddress&&<article className="active"><span>Nouvelle adresse</span><h3>{newAddress.name}</h3><p>Amélie Martin<br/>{newAddress.street}<br/>{newAddress.city}<br/>Belgique</p><button onClick={()=>setSaved("Cette adresse est maintenant disponible pour vos commandes.")}>Utiliser</button></article>}
        <button className="add-address" onClick={()=>setAdding(true)}><Plus/><span>Ajouter une adresse</span></button>
      </div>
      {adding&&<AddressModal initial={editing==="primary"?primary:billing} close={()=>setAdding(false)} save={(next)=>{if(editing==="primary"){setPrimary(next);setNewAddress(next);window.localStorage.setItem("koom-primary-address",JSON.stringify(next));setSaved("Adresse principale enregistrée.");}else{setBilling(next);window.localStorage.setItem("koom-billing-address",JSON.stringify(next));setSaved("Adresse de facturation enregistrée.");}setAdding(false);}}/>}{saved&&<p className="account-feedback">{saved}</p>}
    </AccountSection>
  );
}

function AddressModal({initial,close,save}:{initial:{name:string;street:string;city:string};close:()=>void;save:(value:{name:string;street:string;city:string})=>void}){const [label,setLabel]=useState(initial.name);const [street,setStreet]=useState(initial.street);const [city,setCity]=useState(initial.city);return <div className="account-modal-backdrop" onClick={close}><form className="address-modal" onClick={event=>event.stopPropagation()} onSubmit={event=>{event.preventDefault();save({name:label,street,city});}}><button className="modal-close" type="button" onClick={close}><X size={18}/></button><p className="eyebrow dark">Adresse de livraison</p><h2>Où souhaitez-vous<br/><em>recevoir vos douceurs ?</em></h2><p className="address-modal-copy">Ces informations seront proposées automatiquement à votre prochaine commande.</p><label>Nom de l’adresse<input value={label} onChange={event=>setLabel(event.target.value)} placeholder="Chez moi" required/></label><label>Rue et numéro<input value={street} onChange={event=>setStreet(event.target.value)} placeholder="Rue, numéro, étage…" required/></label><div><label>Code postal et ville<input value={city} onChange={event=>setCity(event.target.value)} placeholder="1000 Bruxelles" required/></label><label>Pays<select defaultValue="BE"><option value="BE">Belgique</option><option value="FR">France</option><option value="NL">Pays-Bas</option><option value="DE">Allemagne</option></select></label></div><label className="address-default"><input type="checkbox" defaultChecked/> Utiliser comme adresse par défaut</label><button className="address-save" type="submit"><MapPin size={16}/> Enregistrer cette adresse</button></form></div>}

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
  const [number, setNumber] = useState(""); const [method,setMethod]=useState<"card"|"paypal"|"bancontact">("card");
  return <div className="account-modal-backdrop" onClick={close}><form className="account-card-modal" onClick={(event) => event.stopPropagation()} onSubmit={(event) => { event.preventDefault(); save(method==="card"?number.slice(-4).padStart(4,"0"):method==="paypal"?"PayPal":"Bancontact"); }}><button type="button" className="modal-close" onClick={close}><X size={18}/></button><p className="eyebrow dark">Paiement sécurisé</p><h2>Ajoutez votre moyen<br/><em>de paiement.</em></h2><div className="wallet-method-picker"><button type="button" className={method==="card"?"active":""} onClick={()=>setMethod("card")}><b className="visa-logo">VISA</b><i>••</i></button><button type="button" className={method==="bancontact"?"active":""} onClick={()=>setMethod("bancontact")}><b className="bancontact-logo">B</b>Bancontact</button><button type="button" className={method==="paypal"?"active":""} onClick={()=>setMethod("paypal")}><b className="paypal-logo">P</b>PayPal</button></div>{method==="card"?<><label>Numéro de carte<input required inputMode="numeric" minLength={12} value={number} onChange={(event) => setNumber(event.target.value.replace(/\D/g, ""))} placeholder="0000 0000 0000 0000"/></label><div className="card-form-row"><label>Expiration<input required placeholder="MM / AA"/></label><label>CVC<input required inputMode="numeric" placeholder="123"/></label></div></>:<div className="stripe-redirect"><ShieldCheck/><p>{method==="paypal"?"Vous serez redirigé vers PayPal pour autoriser votre moyen de paiement.":"Vous serez redirigé vers Bancontact pour autoriser votre moyen de paiement."}</p></div>}<button className="card-save" type="submit"><ShieldCheck size={16}/> Continuer avec {method==="card"?"la carte":method==="paypal"?"PayPal":"Bancontact"}</button><small>Stripe chiffre les données bancaires : Koom Home ne conserve jamais les numéros complets.</small></form></div>;
}

function GiftCards() {
  const [balance,setBalance]=useState(0); const [code,setCode]=useState(""); const [notice,setNotice]=useState(""); const [flipped,setFlipped]=useState(false); const mobileQrOpen=false; const [qr,setQr]=useState(""); const [cardCode,setCardCode]=useState("KH-2026-0926-001");
  const refresh=()=>fetch("/api/wallet?email=amelie@exemple.be").then(r=>r.json()).then(data=>{setBalance(Number(data.balance||0));if(data.cards?.[0]?.code)setCardCode(data.cards[0].code);}).catch(()=>{});
  useEffect(refresh,[]);
  useEffect(()=>{QRCode.toDataURL(`KOOM-GIFTCARD|${cardCode}`,{margin:1,width:240}).then(setQr).catch(()=>{});},[cardCode]);
  const redeem=async()=>{setNotice("");const response=await fetch("/api/wallet",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"redeem",code,email:"amelie@exemple.be"})});const data=await response.json();if(!response.ok)return setNotice(data.error||"Carte invalide.");setCode("");await refresh();setNotice("Carte ajoutée à votre solde Koom.");};
  return (
    <AccountSection eyebrow="Carte Koom Home" title="Votre solde, toujours avec vous.">
      <div className="account-gift-grid">
        <div className="account-gift-mobile-wrap">
        <button type="button" className={`account-gift-flip ${flipped?"is-flipped":""}`} onMouseEnter={()=>setFlipped(true)} onMouseLeave={()=>setFlipped(false)} onClick={()=>setFlipped(!flipped)} aria-label="Retourner votre carte cadeau Koom Home"><span className="account-gift-card account-gift-card--physical wallet-card account-gift-front"><div className="account-gift-texture"/><div className="account-gift-foil"/><header><span>KOOM HOME</span><small>CARTE DE SOLDE</small></header><div className="account-gift-chip"><i/><i/><i/><i/></div><span className="account-gift-contactless">)))</span><strong>{money(balance)}</strong><p className="account-gift-number">KH 2026 · 0926 · 001</p><span className="account-gift-store">Utilisable en boutique · touchez pour scanner</span><span className="account-gift-turn-hint">Touchez la carte pour voir le QR code</span><footer><span>SOLDE Koom disponible</span><small>Une carte cadeau ajoutée devient votre moyen de paiement.</small><b>KH</b></footer></span><span className="account-gift-back"><b>KOOM HOME <small>PAIEMENT EN BOUTIQUE</small></b><i className="gift-magnetic-strip"/><span className="gift-back-signature"><em>Amélie Martin</em><strong>CVV  •••</strong></span><span className="gift-back-content"><img src={qr} alt="QR code de paiement boutique"/><span><strong>Présentez ce QR code</strong><small>Le solde est débité directement à la caisse.</small><b>KH-2026-0926-001</b></span></span><i className="gift-back-legal">Carte personnelle · non cessible · Koom Home Bruxelles</i></span></button>
        <button type="button" className={`account-gift-mobile-toggle ${flipped?"open":""}`} onClick={()=>setFlipped(!flipped)}><RefreshCw size={16}/>{flipped ? "Voir le recto de ma carte" : "Retourner ma carte"}</button>
        {mobileQrOpen&&<section className="account-gift-mobile-qr"><img src={qr} alt="QR code de votre carte Koom Home"/><div><b>Votre carte est prête.</b><span>Présentez ce QR code à la caisse pour régler avec votre solde Koom.</span><small>{cardCode}</small></div></section>}
        <p className="account-gift-mobile-help">Présentez le QR code en boutique pour payer avec votre solde.</p>
        </div>
        <div className="account-mini-panel gift">
          <Gift size={24}/>
          <h3>Ajouter un code cadeau.</h3>
          <p>Saisissez son code : son montant rejoint immédiatement votre solde.</p>
          <div className="gift-redeem"><input value={code} onChange={event=>setCode(event.target.value.toUpperCase())} placeholder="KH-GIFT-0000"/><button onClick={redeem} disabled={!code.trim()}>Ajouter</button></div>
          {notice&&<small className="gift-notice">{notice}</small>}
          <Link href="/carte-cadeau">Offrir une carte Koom Home</Link>
        </div>
      </div>
    </AccountSection>
  );
}

function Security() {
  const [notice,setNotice]=useState("");
  return (
    <AccountSection eyebrow="Securite" title="Votre compte reste simple et protege.">
      <div className="security-list">
        <article><KeyRound/><div><h3>Mot de passe</h3><p>Derniere mise a jour il y a 28 jours.</p></div><button onClick={()=>setNotice("Un lien sécurisé de changement de mot de passe est prêt.")}>Modifier</button></article>
        <article><ShieldCheck/><div><h3>Verification en deux etapes</h3><p>Ajoutez une confirmation par e-mail pour les connexions sensibles.</p></div><button onClick={()=>setNotice("La vérification par e-mail a été activée.")}>Activer</button></article>
        <article><Check/><div><h3>Sessions actives</h3><p>1 appareil connecte actuellement a Bruxelles.</p></div><button onClick={()=>setNotice("Une seule session active est actuellement détectée.")}>Voir</button></article>
      </div>
      {notice&&<p className="account-feedback">{notice}</p>}
    </AccountSection>
  );
}

function Preferences() {
  const [saved,setSaved]=useState(false);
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
      <button className="account-save-button" onClick={()=>setSaved(true)}>Enregistrer mes préférences</button>{saved&&<p className="account-feedback">Vos préférences ont été enregistrées.</p>}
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
  const [returnStep, setReturnStep] = useState<"idle" | "form" | "confirm" | "ready">("idle");
  const [returnReason, setReturnReason] = useState("Le produit ne convient pas");
  const [returnReference, setReturnReference] = useState("");
  const returnDeadline = new Date(2026, 7, 27);
  const canReturn = order.id === "KH-260718";

  useEffect(() => {
    const saved = window.localStorage.getItem(`koom-return-${order.id}`);
    if (saved) {
      const record = JSON.parse(saved) as { reference: string; reason: string };
      setReturnReference(record.reference);
      setReturnReason(record.reason);
      setReturnStep("ready");
    }
  }, [order.id]);

  const requestReturn = async () => {
    const response = await fetch("/api/returns", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: order.id, product: order.product.name, total: order.total, reason: returnReason }) });
    const record = await response.json() as { reference?: string };
    const reference = record.reference || `RET-${order.id.slice(-6)}`;
    window.localStorage.setItem(`koom-return-${order.id}`, JSON.stringify({ reference, reason: returnReason, requestedAt: new Date().toISOString() }));
    setReturnReference(reference);
    setReturnStep("ready");
  };

  const printReturnLabel = async () => {
    const reference = returnReference || `RET-${order.id.slice(-6)}`;
    const qr = await QRCode.toDataURL(`KOOM-RETURN|${reference}|${order.id}`, { margin: 1, width: 210, color: { dark: "#30251f", light: "#faf8f3" } });
    const page = `<!doctype html><html><head><title>Bon de retour ${reference}</title><style>body{margin:0;background:#f4f0e8;color:#29221d;font-family:Arial}.label{max-width:680px;margin:auto;padding:46px}.head{display:flex;justify-content:space-between;gap:20px;padding-bottom:23px;border-bottom:2px solid #30251f}.brand{font:700 24px Georgia;letter-spacing:3px}.tag{font-size:10px;letter-spacing:2px;color:#9a604b}.title{margin:45px 0 10px;font:44px Georgia}.box{margin-top:26px;padding:25px;border:1px solid #cdbdaa;border-radius:22px;background:#faf8f3}.route{display:grid;grid-template-columns:1fr 70px 1fr;gap:12px;align-items:center;margin:25px 0}.route b{display:block;margin-bottom:7px;font-size:10px;letter-spacing:1px;text-transform:uppercase}.route p{margin:0;line-height:1.55}.arrow{text-align:center;font-size:27px}.qr{display:flex;align-items:center;gap:20px;margin-top:26px;padding:18px;background:#e7ddd2;border-radius:18px}.qr img{width:110px;height:110px}.note{margin-top:32px;font-size:12px;line-height:1.65;color:#70655d}</style></head><body><main class="label"><header class="head"><b class="brand">KOOM HOME</b><span class="tag">BON DE RETOUR</span></header><h1 class="title">Retour, tout simplement.</h1><p>Référence <b>${reference}</b><br>Commande ${order.id} · ${order.product.name}</p><section class="box"><div class="route"><div><b>Expéditeur</b><p>Votre adresse de livraison<br>Commande ${order.id}</p></div><div class="arrow">→</div><div><b>Destination</b><p>Koom Home — Retours<br>Bruxelles, Belgique</p></div></div><p><b>Motif déclaré :</b> ${returnReason}</p></section><section class="qr"><img src="${qr}"/><p><b>Présentez ce code au point bpost.</b><br><br>Déposez votre colis fermé avec ce bon. Dès le premier scan transporteur, le suivi de retour sera synchronisé sur votre compte.</p></section><p class="note">Conservez votre preuve de dépôt. Le remboursement est confirmé après réception et contrôle de l’article par Koom Home.</p></main></body></html>`;
    const win = window.open("", "_blank"); if (win) { win.document.write(page); win.document.close(); win.print(); }
  };

  const invoice = async () => {
    const verification = `KOOM-INVOICE|${order.id}|${order.total.toFixed(2)}|${order.date.replaceAll(" ","-")}|SIM-2026`;
    const qr = await QRCode.toDataURL(verification,{margin:1,width:180,color:{dark:"#30251f",light:"#f4f0e8"}});
    const page = `<!doctype html><html><head><title>Facture ${order.id}</title><style>body{margin:0;background:#f4f0e8;color:#29221d;font-family:Arial}.sheet{max-width:760px;margin:auto;padding:58px}.top{display:flex;justify-content:space-between;border-bottom:1px solid #d4c5b5;padding-bottom:35px}.brand{font:27px Georgia;letter-spacing:4px}.tag{color:#9a604b;font-size:10px;letter-spacing:2px}.title{font:48px Georgia;margin:52px 0 12px}.row{display:flex;justify-content:space-between;padding:18px 0;border-bottom:1px solid #dfd4c9}.total{margin-top:32px;padding:25px;border-radius:26px;background:#3a2d24;color:white;font:28px Georgia}.verify{margin-top:35px;display:flex;align-items:center;gap:20px;padding:18px;border:1px solid #d4c5b5;border-radius:18px}.verify img{width:100px;height:100px}.note{margin-top:45px;color:#776d64;font-size:12px;line-height:1.6}</style></head><body><main class="sheet"><header class="top"><b class="brand">KOOM HOME</b><span class="tag">FACTURE ${order.id}</span></header><h1 class="title">Merci pour votre<br>maison.</h1><p>Commande du ${order.date}<br>Livraison ${order.delivery}</p><div class="row"><span><b>${order.product.name}</b><br><small>Quantite 1</small></span><b>${money(order.total)}</b></div><div class="row"><span>Livraison</span><span>Offerte</span></div><div class="total">Total regle <span style="float:right">${money(order.total)}</span></div><div class="verify"><img src="${qr}"/><span><b>Facture vérifiable</b><br><small>Référence unique : ${verification}</small><br><small>Scannez ce QR code dans l’administration Koom Home.</small></span></div><p class="note">Koom Home, Bruxelles<br>Une maison qui vous ressemble.</p></main></body></html>`;
    const win = window.open("", "_blank"); if (win) { win.document.write(page); win.document.close(); win.print(); }
  };
  const reasons = ["Le produit ne convient pas", "La couleur ne convient pas", "Je souhaite un échange", "Article reçu endommagé", "Erreur de commande"];
  return <div className="account-modal-backdrop" onClick={close}><article className="account-order-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={close}><X size={18}/></button><p className="eyebrow dark">Commande {order.id}</p><h2>{order.product.name}</h2><img src={order.product.images[0]} alt=""/><div className="modal-order-meta"><span>Statut <b>{order.status}</b></span><span>Livraison <b>{order.delivery}</b></span><span>Total <b>{money(order.total)}</b></span></div><div className="invoice-callout"><FileText/><div><strong>Votre facture Koom Home</strong><p>Prête à être enregistrée au format PDF.</p></div><button onClick={invoice}><Download size={15}/> Facture PDF</button></div><section className="order-return-panel">{canReturn && returnStep === "idle" && <><div className="return-panel-copy"><RotateCcw/><div><strong>Un retour, sans détour.</strong><p>Vous avez jusqu’au {returnDeadline.toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" })} pour créer votre bon.</p></div></div><button className="return-panel-action" onClick={() => setReturnStep("form")}>Demander un retour</button></>}{canReturn && returnStep === "form" && <div className="return-form"><div><p className="eyebrow dark">Retour {order.id}</p><strong>Pourquoi souhaitez-vous retourner cette pièce&nbsp;?</strong></div><div className="return-reasons" role="radiogroup" aria-label="Motif du retour">{reasons.map((reason) => <button key={reason} type="button" role="radio" aria-checked={returnReason === reason} className={returnReason === reason ? "selected" : ""} onClick={() => setReturnReason(reason)}><span>{returnReason === reason && <Check size={13}/>}</span>{reason}</button>)}</div><button className="return-panel-action" onClick={() => setReturnStep("confirm")}>Continuer</button></div>}{canReturn && returnStep === "confirm" && <div className="return-confirm"><RotateCcw/><div><p className="eyebrow dark">Dernière vérification</p><strong>Êtes-vous vraiment sûr de retourner cette pièce&nbsp;?</strong><p>Votre bon bpost sera créé immédiatement. Le remboursement intervient après réception et contrôle par Koom Home.</p><div><button onClick={() => setReturnStep("form")}>Modifier</button><button onClick={requestReturn}>Oui, créer mon retour</button></div></div></div>}{canReturn && returnStep === "ready" && <div className="return-ready"><div className="return-ready-top"><Check/><div><span>Retour enregistré</span><strong>Bon bpost prêt à imprimer</strong><p>Référence {returnReference}. Le statut évoluera dès le scan du colis.</p></div></div><button className="return-panel-action" onClick={printReturnLabel}><Download size={15}/> Imprimer le bon de retour</button></div>}{!canReturn && <div className="return-expired"><RotateCcw/><div><strong>Délai de retour terminé</strong><p>Pour toute question sur cette commande, notre équipe reste à votre écoute.</p></div></div>}</section></article></div>;
}
