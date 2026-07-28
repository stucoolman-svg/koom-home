"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Check, ChevronDown, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import { catalog, money } from "../catalog";

export default function CheckoutPage() {
  const query = useSearchParams();
  const gift = Number(query.get("gift") || 0);
  const product = catalog[0];
  const total = gift || (product.salePrice ?? product.price);
  const [paid, setPaid] = useState(false);

  return (
    <main className="checkout-page">
      <header className="checkout-header"><Link href="/" className="brand">KOOM <span>HOME</span></Link><div><LockKeyhole size={14}/> Paiement sécurisé</div></header>
      <div className="checkout-layout">
        <section className="checkout-main">
          <Link href={gift ? "/carte-cadeau" : "/"} className="checkout-back"><ArrowLeft size={15}/> Retour</Link>
          <div className="checkout-intro"><p className="eyebrow dark">Finaliser la commande</p><h1>Presque<br/><em>chez vous.</em></h1></div>
          <form onSubmit={(e) => { e.preventDefault(); setPaid(true); }}>
            <div className="checkout-section">
              <div className="checkout-section-head"><span>01</span><div><h2>Vos coordonnées</h2><p>Pour vous tenir informé de votre commande.</p></div></div>
              <div className="checkout-fields"><label className="full"><span>Adresse e-mail</span><input type="email" required placeholder="vous@exemple.com"/></label><label><span>Prénom</span><input required/></label><label><span>Nom</span><input required/></label></div>
            </div>
            {!gift && <div className="checkout-section">
              <div className="checkout-section-head"><span>02</span><div><h2>Adresse de livraison</h2><p>Livraison offerte dès 100 €.</p></div></div>
              <div className="checkout-fields"><label className="full"><span>Adresse</span><input required placeholder="Rue et numéro"/></label><label><span>Code postal</span><input required/></label><label><span>Ville</span><input required/></label><label className="full select-field"><span>Pays</span><select><option>Belgique</option><option>France</option><option>Luxembourg</option></select><ChevronDown size={15}/></label></div>
            </div>}
            <div className="checkout-section">
              <div className="checkout-section-head"><span>{gift ? "02" : "03"}</span><div><h2>Paiement</h2><p>Vos données sont chiffrées et protégées.</p></div></div>
              <div className="payment-tabs"><button type="button" className="active"><CreditCard size={17}/> Carte bancaire</button><button type="button">Bancontact</button><button type="button">PayPal</button></div>
              <div className="card-fields"><label><span>Numéro de carte</span><div><input required placeholder="1234 5678 9012 3456"/><CreditCard size={18}/></div></label><div><label><span>Expiration</span><input required placeholder="MM / AA"/></label><label><span>CVC</span><input required placeholder="123"/></label></div></div>
            </div>
            <button className="sheet-button checkout-pay" type="submit"><span>Payer maintenant</span><i>{money(total)}</i><LockKeyhole size={17}/></button>
            <p className="secure-note"><ShieldCheck size={15}/> Paiement de démonstration — aucune transaction ne sera débitée.</p>
          </form>
          {paid && <div className="checkout-success"><span><Check/></span><div><h3>Interface prête.</h3><p>Le paiement réel sera actif après connexion à Stripe ou Shopify.</p></div></div>}
        </section>
        <aside className="order-summary">
          <p className="eyebrow dark">Votre commande</p>
          <h2>Un choix<br/><em>qui fait du bien.</em></h2>
          {gift ? <div className="summary-gift"><span>KOOM HOME</span><strong>{money(gift)}</strong><p>Carte cadeau numérique</p></div> : <div className="summary-product"><img src={product.images[0]} alt={product.name}/><div><h3>{product.name}</h3><p>{product.detail}</p><span>Quantité : 1</span></div><strong>{money(total)}</strong></div>}
          <div className="summary-lines"><p><span>Sous-total</span><strong>{money(total)}</strong></p><p><span>Livraison</span><strong>{gift ? "Numérique" : total >= 100 ? "Offerte" : "4,95 €"}</strong></p></div>
          <div className="summary-total"><span>Total <i>TVA incluse</i></span><strong>{money(total)}</strong></div>
          <div className="summary-trust"><ShieldCheck/><p><strong>Achetez sereinement</strong><span>Paiement sécurisé · retours sous 30 jours</span></p></div>
        </aside>
      </div>
    </main>
  );
}
