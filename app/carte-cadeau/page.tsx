"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Mail, Menu, Search, ShoppingBag, X } from "lucide-react";
import { money } from "../catalog";
import { HeaderOverlays } from "../components/HeaderOverlays";

const amounts = [25, 50, 75, 100, 150, 200];

export default function GiftCardPage() {
  const [amount, setAmount] = useState(75);
  const [custom, setCustom] = useState("");
  const [recipient, setRecipient] = useState("Une personne précieuse");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("Pour rendre ta maison encore plus douce.");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [dateDialogOpen, setDateDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const selectedAmount = custom ? Math.max(10, Number(custom) || 0) : amount;
  const localNow = new Date();
  const today = `${localNow.getFullYear()}-${String(localNow.getMonth() + 1).padStart(2, "0")}-${String(localNow.getDate()).padStart(2, "0")}`;
  const deliveryLabel = deliveryDate ? new Intl.DateTimeFormat("fr-BE", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${deliveryDate}T12:00:00`)) : "Dès la validation";
  const checkoutQuery = new URLSearchParams({ gift: String(selectedAmount), recipient, email: recipientEmail, date: deliveryDate, sender }).toString();
  const firstWeekday = (calendarMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarDays = Array.from({ length: firstWeekday + daysInMonth }, (_, index) => index < firstWeekday ? null : index - firstWeekday + 1);
  const monthLabel = new Intl.DateTimeFormat("fr-BE", { month: "long", year: "numeric" }).format(calendarMonth);
  const openDateDialog = () => { if (deliveryDate) { const [year, month] = deliveryDate.split("-").map(Number); setCalendarMonth(new Date(year, month - 1, 1)); } setDateDialogOpen(true); };
  const selectDate = (day: number) => { const value = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`; setDeliveryDate(value); };

  return (
    <main className="gift-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><Link href="/contact" className="contact-header-link">Nous contacter</Link><span className="gift-header-pill active">Carte cadeau</span><button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19}/></button><button className="icon-button bag-button"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>

      <section className="gift-stage">
        <motion.div className="gift-art" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="gift-art-copy"><p>Offrir Koom Home</p><h1>Un peu de beau,<br/><em>beaucoup de vous.</em></h1></div>
          <div className="gift-ribbon ribbon-one"/><div className="gift-ribbon ribbon-two"/>
          <div className="gift-petal petal-one"/><div className="gift-petal petal-two"/>
          <div className="gift-card-shadow-card"/>
          <motion.div className="gift-card-preview" animate={{ y: [0, -6, 0], rotate: [-2, -1.3, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <div className="gift-card-texture" aria-hidden="true"/><div className="gift-card-glow" aria-hidden="true"/><div className="gift-card-foil" aria-hidden="true"/>
            <div className="gift-card-top"><span>KOOM HOME</span><i>CARTE CADEAU</i></div>
            <div className="gift-card-chip" aria-hidden="true"><i/><i/><i/><i/></div>
            <div className="gift-card-amount">{money(selectedAmount)}</div>
            <div className="gift-card-person"><span>Pour</span><strong>{recipient || "Une personne précieuse"}</strong><small>{sender ? `De la part de ${sender}` : "Une attention signée Koom Home"}</small></div>
            <p>{message || "Un cadeau pour mieux habiter."}</p>
            <div className="gift-card-bottom"><i>Valable 12 mois · En ligne</i><b>KH</b><small>Nº KH-2026-001</small></div><span className="gift-card-edge" aria-hidden="true"/>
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
              <label className="full"><span>E-mail du destinataire</span><input type="email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} placeholder="prenom@exemple.com"/><i>La carte sera envoyée à cette adresse</i></label>
              <label className="full"><span>Votre mot doux</span><textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={140}/><i>{message.length}/140</i></label>
            </div>
          </div>
          <div className="gift-step delivery-choice">
            <button type="button" className="delivery-option active"><Mail size={18}/><span><strong>Envoi par e-mail</strong><small>{recipientEmail || "Indiquez l’adresse du destinataire"}</small></span><Check size={15}/></button>
            <button type="button" className={deliveryDate ? "delivery-option active" : "delivery-option"} onClick={openDateDialog}><CalendarDays size={18}/><span><strong>Planifier l’envoi</strong><small>{deliveryDate ? deliveryLabel : "Choisir une date future"}</small></span><ArrowRight size={15}/></button>
          </div>
          <Link href={`/checkout?${checkoutQuery}`} className="sheet-button"><span>Offrir cette carte</span><i>{money(selectedAmount)}</i><ArrowRight size={18}/></Link>
          <p className="gift-terms">Carte numérique envoyée par e-mail · valable 12 mois · utilisable en une ou plusieurs fois.</p>
        </motion.div>
      </section>

      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>
      {dateDialogOpen && <div className="gift-date-backdrop" onMouseDown={() => setDateDialogOpen(false)}><motion.section className="gift-date-dialog" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Planifier l’envoi de la carte cadeau"><button className="gift-date-close" type="button" onClick={() => setDateDialogOpen(false)} aria-label="Fermer"><X size={18}/></button><p>ENVOI PROGRAMMÉ</p><h2>Choisissez le bon<br/><em>moment.</em></h2><span>La carte sera envoyée à <b>{recipientEmail || "l’adresse que vous indiquerez"}</b>.</span><div className="gift-calendar"><div className="gift-calendar-head"><button type="button" aria-label="Mois précédent" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))} disabled={calendarMonth.getFullYear() === new Date().getFullYear() && calendarMonth.getMonth() === new Date().getMonth()}><ChevronLeft size={17}/></button><strong>{monthLabel}</strong><button type="button" aria-label="Mois suivant" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}><ChevronRight size={17}/></button></div><div className="gift-calendar-week">{["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map(day => <span key={day}>{day}</span>)}</div><div className="gift-calendar-days">{calendarDays.map((day, index) => { if (!day) return <i key={`empty-${index}`}/>; const dateValue = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`; const isPast = dateValue < today; return <button key={dateValue} type="button" disabled={isPast} className={deliveryDate === dateValue ? "selected" : ""} onClick={() => selectDate(day)}>{day}</button>; })}</div></div><small>Les dates passées ne sont pas disponibles.</small><button className="gift-date-confirm" type="button" onClick={() => setDateDialogOpen(false)} disabled={!deliveryDate}><Check size={16}/> Programmer pour le {deliveryDate ? deliveryLabel : "…"}</button></motion.section></div>}

      <section className="gift-how">
        <p className="eyebrow dark">Simplement attentionné</p>
        <div>{[["01","Vous composez","Montant, message et date : vous choisissez chaque détail."],["02","Nous l’envoyons","La carte arrive dans un bel e-mail signé Koom Home."],["03","Ils choisissent","Toute la collection est à eux, pendant douze mois."]].map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div>
      </section>
    </main>
  );
}
