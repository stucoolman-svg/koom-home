"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Menu, Search, ShoppingBag } from "lucide-react";
import { HeaderOverlays } from "../components/HeaderOverlays";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <main className="contact-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><span className="contact-header-link active">Nous contacter</span><Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link><button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19}/></button><button className="icon-button bag-button"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>
      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>

      <section className="contact-hero">
        <div className="contact-hero-copy"><p className="eyebrow">Un mot, une question</p><h1>Parlons de<br/><em>votre maison.</em></h1><p>Une équipe à taille humaine, installée à Bruxelles et attentive à chaque détail. Nous répondons sous 24 heures, du lundi au vendredi.</p></div>
        <div className="contact-sculpture"><span>K</span><i>Bruxelles<br/>Belgique</i></div>
      </section>

      <section className="contact-body">
        <aside className="contact-details">
          <p className="eyebrow dark">Nos coordonnées</p>
          <h2>Nous sommes<br/><em>tout près.</em></h2>
          <div className="contact-lines">
            <div><span>Adresse</span><p>Rue Henri de Saegher 1a<br/>1080 Molenbeek-Saint-Jean<br/>Belgique</p></div>
            <div><span>E-mail</span><a href="mailto:contact@koomhome.be">contact@koomhome.be</a></div>
            <div><span>Téléphone</span><a href="tel:+32484918883">+32 484 91 88 83</a></div>
            <div><span>Horaires</span><p>Lundi–Vendredi : 9h00–18h00<br/>Samedi : 10h00–14h00</p></div>
          </div>
          <div className="contact-order-note"><span>Une question sur une commande ?</span><p>Ajoutez simplement votre numéro de commande au message pour que nous puissions vous aider plus vite.</p></div>
        </aside>

        <div className="contact-form-card">
          {sent ? <div className="contact-success"><span><Check/></span><p className="eyebrow dark">Message envoyé</p><h2>Merci de nous avoir écrit.</h2><p>Notre équipe vous répondra dans les 24 heures ouvrées.</p><button onClick={() => setSent(false)}>Envoyer un autre message</button></div> :
          <form onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
            <div className="contact-form-heading"><span>01</span><div><p className="eyebrow dark">Écrivez-nous</p><h2>Comment pouvons-nous<br/><em>vous aider ?</em></h2></div></div>
            <div className="contact-fields">
              <label><span>Votre nom</span><input required placeholder="Prénom et nom"/></label>
              <label><span>Votre e-mail</span><input required type="email" placeholder="vous@exemple.com"/></label>
              <label className="full"><span>Sujet</span><select required defaultValue=""><option value="" disabled>Sélectionnez un sujet</option><option>Ma commande</option><option>Question produit</option><option>Retour / échange</option><option>Livraison</option><option>Autre</option></select></label>
              <label className="full message-field"><span>Votre message</span><textarea required value={message} onChange={(event) => setMessage(event.target.value)} maxLength={2000} placeholder="Racontez-nous…"/><i>{message.length} / 2000</i></label>
            </div>
            <button className="sheet-button" type="submit"><span>Envoyer le message</span><i>Réponse sous 24 h</i><ArrowRight size={17}/></button>
          </form>}
        </div>
      </section>

      <section className="contact-map"><div><p className="eyebrow">Notre ancrage</p><h2>Bruxelles,<br/><em>notre maison.</em></h2><a href="https://maps.google.com/?q=Rue+Henri+de+Saegher+1a+1080+Molenbeek-Saint-Jean" target="_blank">Voir sur la carte <ArrowRight size={15}/></a></div><span>50°51′N<br/>4°20′E</span></section>
    </main>
  );
}
