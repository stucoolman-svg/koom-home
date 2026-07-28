"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, MapPin, Package, Plus, Settings, UserRound } from "lucide-react";
import { catalog, money } from "../catalog";

const tabs = [
  { id: "apercu", label: "Vue d’ensemble", icon: UserRound },
  { id: "commandes", label: "Mes commandes", icon: Package },
  { id: "favoris", label: "Mes favoris", icon: Heart },
  { id: "adresses", label: "Mes adresses", icon: MapPin },
  { id: "preferences", label: "Mes préférences", icon: Settings },
];

export default function AccountPage() {
  const [tab, setTab] = useState("apercu");
  const favorites = catalog.slice(1, 4);

  return (
    <main className="account-page">
      <header className="account-header"><Link href="/" className="brand">KOOM <span>HOME</span></Link><Link href="/" className="account-back"><ArrowLeft size={15}/> Retour à la boutique</Link></header>
      <div className="account-layout">
        <aside className="account-sidebar">
          <div className="account-avatar">AM</div>
          <div className="account-name"><p>Bonjour,</p><h1>Amélie</h1><span>amelie@exemple.be</span></div>
          <nav>{tabs.map((item) => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}><Icon size={17}/><span>{item.label}</span><i/></button>; })}</nav>
          <button className="account-logout">Se déconnecter</button>
        </aside>

        <section className="account-content">
          {tab === "apercu" && <>
            <div className="account-title"><div><p className="eyebrow dark">Votre espace Koom</p><h2>Votre maison,<br/><em>en un regard.</em></h2></div><span className="account-number">01</span></div>
            <div className="account-stats"><article><span>03</span><p>Commandes passées</p><small>Voir l’historique</small></article><article><span>04</span><p>Pièces favorites</p><small>Votre sélection</small></article><article><span>120</span><p>Points Koom</p><small>Fidélité</small></article></div>
            <div className="account-block"><div className="account-block-head"><div><p className="eyebrow dark">Dernière commande</p><h3>Une douceur en chemin.</h3></div><button onClick={() => setTab("commandes")}>Voir la commande <ArrowRight size={14}/></button></div><div className="order-card"><img src={catalog[0].images[0]} alt={catalog[0].name}/><div><span>Commande KH-260718</span><h4>{catalog[0].name}</h4><p>Expédiée · livraison estimée demain</p><div className="order-progress"><i/><i/><i/><i/></div></div><strong>{money(catalog[0].salePrice ?? catalog[0].price)}</strong></div></div>
          </>}
          {tab === "commandes" && <AccountSection eyebrow="Vos achats" title="Les pièces qui vous accompagnent."><div className="order-list">{[0,1,4].map((index)=><div className="order-row" key={catalog[index].slug}><span>KH-260{718-index}</span><img src={catalog[index].images[0]} alt=""/><div><h3>{catalog[index].name}</h3><p>{index===0?"Expédiée":"Livrée"} · 1 article</p></div><strong>{money(catalog[index].salePrice ?? catalog[index].price)}</strong><button>Détails <ArrowRight size={13}/></button></div>)}</div></AccountSection>}
          {tab === "favoris" && <AccountSection eyebrow="Votre sélection" title="Gardés tout près."><div className="account-favorites">{favorites.map((item)=><Link href={`/produit/${item.slug}`} key={item.slug}><div><img src={item.images[0]} alt={item.name}/><button><Heart fill="currentColor" size={16}/></button></div><h3>{item.name}</h3><span>{money(item.salePrice ?? item.price)}</span></Link>)}</div></AccountSection>}
          {tab === "adresses" && <AccountSection eyebrow="Livraison" title="Vos lieux familiers."><div className="address-grid"><article className="active"><span>Par défaut</span><h3>Chez moi</h3><p>Amélie Martin<br/>18 rue des Tisserands<br/>1000 Bruxelles<br/>Belgique</p><button>Modifier</button></article><button className="add-address"><Plus/><span>Ajouter une adresse</span></button></div></AccountSection>}
          {tab === "preferences" && <AccountSection eyebrow="Vos choix" title="Un espace à votre rythme."><div className="preference-list">{["Recevoir la lettre Koom","Nouveautés et collections","Conseils matières et entretien"].map((label,index)=><label key={label}><span><strong>{label}</strong><small>{index===0?"Une à deux fois par mois":"Des nouvelles choisies, jamais trop."}</small></span><input type="checkbox" defaultChecked={index<2}/><i/></label>)}</div></AccountSection>}
        </section>
      </div>
    </main>
  );
}

function AccountSection({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return <><div className="account-title"><div><p className="eyebrow dark">{eyebrow}</p><h2>{title}</h2></div></div>{children}</>;
}
