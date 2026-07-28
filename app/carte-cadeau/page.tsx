"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, CalendarDays, Mail, Menu, Search, ShoppingBag } from "lucide-react";
import { money } from "../catalog";

const amounts = [25, 50, 75, 100, 150, 200];

export default function GiftCardPage() {
  const [amount, setAmount] = useState(75);
  const [custom, setCustom] = useState("");
  const [recipient, setRecipient] = useState("Une personne précieuse");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("Pour rendre ta maison encore plus douce.");
  const selectedAmount = custom ? Math.max(10, Number(custom) || 0) : amount;

  return (
    <main className="gift-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu"><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><Link href="/contact" className="contact-header-link">Nous contacter</Link><span className="gift-header-pill active">Carte cadeau</span><button className="icon-button"><Search size={19}/></button><button className="icon-button bag-button"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>

      <section className="gift-stage">
        <motion.div className="gift-art" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="gift-art-copy"><p>Offrir Koom Home</p><h1>Un peu de beau,<br/><em>beaucoup de vous.</em></h1></div>
          <div className="gift-ribbon ribbon-one"/><div className="gift-ribbon ribbon-two"/>
          <div className="gift-petal petal-one"/><div className="gift-petal petal-two"/>
          <div className="gift-card-shadow-card"/>
          <motion.div className="gift-card-preview" animate={{ y: [0, -6, 0], rotate: [-2, -1.3, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <div className="gift-card-top"><span>KOOM HOME</span><i>Nº KH–2026</i></div>
            <div className="gift-card-amount">{money(selectedAmount)}</div>
            <div className="gift-card-person"><span>Pour</span><strong>{recipient || "Une personne précieuse"}</strong></div>
            <p>{message || "Un cadeau pour mieux habiter."}</p>
            <div className="gift-card-bottom"><i>Valable 12 mois · En ligne</i><b>KH</b></div>
          </motion.div>
        </motion.div>

        <motion.div className="gift-config" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
          <p className="eyebrow dark">Créez votre attention</p>
          <h2>Une carte qui leur<br/><em>ressemble.</em></h2>
          <div className="gift-step">
            <div className="gift-step-title"><span>01</span><h3>Choisissez le montant</h3></div>
            <div className="amount-grid">{amounts.map((value) => <button className={!custom && amount === value ? "active" : ""} onClick={() => { setAmount(value); setCustom(""); }} key={value}>{value} €</button>)}</div>
            <label className="custom-amount"><span>Ou votre montant</span><div><input type="number" min="10" max="500" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Ex. 125"/><i>€</i></div></label>
          </div>
          <div className="gift-step">
            <div className="gift-step-title"><span>02</span><h3>Personnalisez votre message</h3></div>
            <div className="gift-fields">
              <label><span>Pour</span><input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Prénom du destinataire"/></label>
              <label><span>De la part de</span><input value={sender} onChange={(e) => setSender(e.target.value)} placeholder="Votre prénom"/></label>
              <label className="full"><span>Votre mot doux</span><textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={140}/><i>{message.length}/140</i></label>
            </div>
          </div>
          <div className="gift-step delivery-choice">
            <div><Mail size={18}/><span><strong>Envoi par e-mail</strong><small>Immédiatement ou à la date de votre choix</small></span></div>
            <div><CalendarDays size={18}/><span><strong>Choisir la date</strong><small>Une surprise au moment parfait</small></span></div>
          </div>
          <Link href={`/checkout?gift=${selectedAmount}`} className="sheet-button"><span>Offrir cette carte</span><i>{money(selectedAmount)}</i><ArrowRight size={18}/></Link>
          <p className="gift-terms">Carte numérique envoyée par e-mail · valable 12 mois · utilisable en une ou plusieurs fois.</p>
        </motion.div>
      </section>

      <section className="gift-how">
        <p className="eyebrow dark">Simplement attentionné</p>
        <div>{[["01","Vous composez","Montant, message et date : vous choisissez chaque détail."],["02","Nous l’envoyons","La carte arrive dans un bel e-mail signé Koom Home."],["03","Ils choisissent","Toute la collection est à eux, pendant douze mois."]].map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div>
      </section>
    </main>
  );
}
