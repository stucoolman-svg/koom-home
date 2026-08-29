"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Check, ChevronDown, CreditCard, LockKeyhole, MapPin, ShieldCheck, Trash2, Truck } from "lucide-react";
import { catalog, money } from "../catalog";
import { useCart } from "../cart";

const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const countryName = new Intl.DisplayNames(["fr"], { type: "region" });
const flagUrl = (code:string) => `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

export default function CheckoutPage() {
  const query = useSearchParams();
  const gift = Number(query.get("gift") || 0);
  const product = catalog[0];
  const cart = useCart();
  const total = gift || cart.total || (product.salePrice ?? product.price);
  const [paid, setPaid] = useState(false);
  const [method, setMethod] = useState<"card"|"bancontact"|"paypal"|"balance">("card");
  const [balance, setBalance] = useState(0);
  const [message, setMessage] = useState("");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [email,setEmail]=useState(""); const [deliveryMode,setDeliveryMode]=useState<"home"|"relay">("home"); const [relay,setRelay]=useState("bpost Point Rue du Bailli 64 · 1050 Bruxelles");
  const [country,setCountry]=useState("BE"); const [address,setAddress]=useState(""); const [postal,setPostal]=useState(""); const [city,setCity]=useState(""); const [places,setPlaces]=useState<{label:string;city:string;postal:string;address?:string}[]>([]); const [countryOpen,setCountryOpen]=useState(false); const [countryQuery,setCountryQuery]=useState("");
  const addressSearchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalTotal = Math.max(0, total - discount);
  useEffect(() => { fetch("/api/wallet?email=amelie@exemple.be").then(r=>r.json()).then(data=>setBalance(Number(data.balance||0))).catch(()=>{}); }, []);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setMessage(""); if(email) window.localStorage.setItem("koom-cart-recovery-email",email);
    if (method === "balance") {
      const response = await fetch("/api/wallet", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({action:"spend",email:"amelie@exemple.be",amount:finalTotal}) });
      const data = await response.json();
      if (!response.ok) return setMessage(data.error || "Le paiement n’a pas pu être effectué.");
      setBalance(data.balance); setMessage(`Paiement accepté · il vous reste ${money(data.balance)}.`);
    }
    if (!gift) { const loyalty=await fetch("/api/loyalty",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount:finalTotal})}).then(response=>response.json()).catch(()=>null); if(loyalty?.earned)setMessage(`Commande confirmée · ${loyalty.earned} points Koom ajoutés à votre compte.`); }
    setPaid(true);
  };
  const applyCoupon = async () => { setCouponMessage(""); const response=await fetch("/api/coupons",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:coupon,subtotal:total})}); const data=await response.json(); if(!response.ok){setDiscount(0);return setCouponMessage(data.error||"Code invalide.");} setDiscount(Number(data.discount));setCouponMessage(`${data.label} appliqué : −${money(data.discount)}.`); };
  const findPostal=(value:string)=>{setPostal(value);if(addressSearchTimer.current)clearTimeout(addressSearchTimer.current);if(value.trim().length<3){setPlaces([]);return;}addressSearchTimer.current=setTimeout(async()=>{const result=await fetch(`/api/address-search?postal=${encodeURIComponent(value)}&country=${country}`).then(r=>r.json()).catch(()=>({places:[]}));setPlaces(result.places||[]);},650);};
  const findAddress=(value:string)=>{setAddress(value);if(addressSearchTimer.current)clearTimeout(addressSearchTimer.current);if(value.trim().length<4){setPlaces([]);return;}addressSearchTimer.current=setTimeout(async()=>{const result=await fetch(`/api/address-search?q=${encodeURIComponent(value)}&country=${country}`).then(r=>r.json()).catch(()=>({places:[]}));setPlaces(result.places||[]);},650);};
  const currentCountry=countryName.of(country)||country;
  const visibleCountries=countryCodes.filter(code=>(countryName.of(code)||code).toLowerCase().includes(countryQuery.toLowerCase()));

  return (
    <main className="checkout-page">
      <header className="checkout-header"><Link href="/" className="brand">KOOM <span>HOME</span></Link><div><LockKeyhole size={14}/> Paiement sécurisé</div></header>
      <div className="checkout-layout">
        <section className="checkout-main">
          <Link href={gift ? "/carte-cadeau" : "/"} className="checkout-back"><ArrowLeft size={15}/> Retour</Link>
          <div className="checkout-intro"><p className="eyebrow dark">Finaliser la commande</p><h1>Presque<br/><em>chez vous.</em></h1></div>
          <form onSubmit={submit}>
            <div className="checkout-section">
              <div className="checkout-section-head"><span>01</span><div><h2>Vos coordonnées</h2><p>Pour vous tenir informé de votre commande.</p></div></div>
              <div className="guest-checkout-note"><Check size={15}/><span><strong>Achat invité</strong> · Créez votre compte après la commande, seulement si vous le souhaitez.</span></div>
              <div className="checkout-fields"><label className="full"><span>Adresse e-mail</span><input type="email" required value={email} onChange={event=>setEmail(event.target.value)} placeholder="vous@exemple.com" autoComplete="email"/></label><label><span>Prénom</span><input required autoComplete="given-name"/></label><label><span>Nom</span><input required autoComplete="family-name"/></label></div>
            </div>
            {!gift && <div className="checkout-section">
              <div className="checkout-section-head"><span>02</span><div><h2>Adresse de livraison</h2><p>Livraison offerte dès 100 €.</p></div></div>
              <div className="checkout-fields"><label className="full postal-field"><span>Adresse</span><input required value={address} onChange={event=>findAddress(event.target.value)} placeholder="Rue et numéro" autoComplete="street-address"/>{places.length>0&&<div className="postal-suggestions">{places.map((place,index)=><button type="button" key={`${place.label}-${index}`} onClick={()=>{setAddress(place.address||place.label);setCity(place.city);setPostal(place.postal);setPlaces([])}}>{place.address||place.label}<small>{place.postal} · {place.city}</small></button>)}</div>}</label><label className="postal-field"><span>Code postal</span><input required value={postal} onChange={event=>findPostal(event.target.value)} inputMode="numeric" autoComplete="postal-code"/>{places.length>0&&<div className="postal-suggestions">{places.map((place,index)=><button type="button" key={`${place.label}-${index}`} onClick={()=>{setCity(place.city);setPostal(place.postal);setPlaces([])}}>{place.city||place.label}<small>{place.postal}</small></button>)}</div>}</label><label><span>Ville</span><input required value={city} onChange={event=>setCity(event.target.value)} autoComplete="address-level2"/></label><label className="full country-field"><span>Pays</span><button type="button" className="country-selected" onClick={()=>setCountryOpen(!countryOpen)}><img src={flagUrl(country)} alt=""/>{currentCountry}<ChevronDown size={15}/></button>{countryOpen&&<div className="country-popover"><input autoFocus value={countryQuery} onChange={event=>setCountryQuery(event.target.value)} placeholder="Rechercher un pays"/>{visibleCountries.map(code=><button type="button" key={code} onClick={()=>{setCountry(code);setCountryOpen(false);setCountryQuery("");setPlaces([])}}><img src={flagUrl(code)} alt=""/>{countryName.of(code)}</button>)}</div>}<input type="hidden" name="country" value={country}/></label></div>
            </div>}
            {!gift && <div className="checkout-section delivery-choice"><div className="checkout-section-head"><span>03</span><div><h2>Mode de livraison</h2><p>Choisissez la réception qui vous simplifie la vie.</p></div></div><div className="delivery-mode-tabs"><button type="button" className={deliveryMode==="home"?"active":""} onClick={()=>setDeliveryMode("home")}><Truck size={18}/><span><strong>À domicile</strong><small>Directement chez vous</small></span></button><button type="button" className={deliveryMode==="relay"?"active":""} onClick={()=>setDeliveryMode("relay")}><MapPin size={18}/><span><strong>Point relais bpost</strong><small>Retrait quand vous voulez</small></span></button></div>{deliveryMode==="relay"&&<div className="relay-picker"><div className="relay-picker-heading"><MapPin size={17}/><span><strong>Votre point bpost</strong><small>Choisissez le point le plus pratique. La recherche autour de votre adresse s’activera avec l’API bpost.</small></span></div><div className="relay-options">{["bpost Point Rue du Bailli 64 · 1050 Bruxelles","bpost Point Avenue Louise 146 · 1050 Bruxelles","bpost Point Chaussée de Charleroi 120 · 1060 Bruxelles"].map((point,index)=><button key={point} type="button" className={relay===point?"active":""} onClick={()=>setRelay(point)}><span><b>{index===0?"À 4 min":"À 7 min"}</b>{point.replace("bpost Point ","")}</span>{relay===point&&<Check size={15}/>}</button>)}</div></div>}</div>}
            {!gift && <div className="checkout-section coupon-section"><div className="checkout-section-head"><span>04</span><div><h2>Code avantage</h2><p>Un code Koom, une attention en plus.</p></div></div><div className="coupon-entry"><input value={coupon} onChange={event=>setCoupon(event.target.value.toUpperCase())} placeholder="Ex. BIENVENUE10"/><button type="button" onClick={applyCoupon} disabled={!coupon.trim()}>Appliquer</button></div>{couponMessage&&<p className={discount?"coupon-ok":"coupon-error"}>{couponMessage}</p>}</div>}
            <div className="checkout-section">
              <div className="checkout-section-head"><span>{gift ? "02" : "05"}</span><div><h2>Paiement</h2><p>Vos données sont chiffrées et protégées.</p></div></div>
              <div className="payment-tabs payment-methods"><button type="button" className={method==="card"?"active":""} onClick={()=>setMethod("card")}><span className="payment-brand-stack"><img src="https://cdn.simpleicons.org/visa/1A3E88" alt="Visa"/><img src="https://cdn.simpleicons.org/mastercard/EB001B" alt="Mastercard"/></span>Carte bancaire</button><button type="button" className={method==="bancontact"?"active":""} onClick={()=>setMethod("bancontact")}><img className="payment-logo bancontact-real" src="/payment/bancontact.svg" alt="Bancontact"/>Bancontact</button><button type="button" className={method==="paypal"?"active":""} onClick={()=>setMethod("paypal")}><img className="payment-logo" src="https://cdn.simpleicons.org/paypal/003087" alt="PayPal"/>PayPal</button><button type="button" className={method==="balance"?"active":""} onClick={()=>setMethod("balance")}><span className="balance-mark">K</span>Solde <strong>{money(balance)}</strong></button></div>
              {method === "card" && <div className="card-fields"><label><span>Numéro de carte</span><div><input required placeholder="1234 5678 9012 3456"/><CreditCard size={18}/></div></label><div><label><span>Expiration</span><input required placeholder="MM / AA"/></label><label><span>CVC</span><input required placeholder="123"/></label></div></div>}
              {method === "balance" && <div className="wallet-checkout"><span>Votre solde Koom</span><strong>{money(balance)}</strong><p>{balance >= finalTotal ? `${money(finalTotal)} seront déduits de votre compte.` : `Il manque ${money(finalTotal-balance)} pour régler cette commande.`}</p></div>}
            </div>
            <button className="sheet-button checkout-pay" type="submit" disabled={method==="balance"&&balance<finalTotal}><span>{method==="balance"?"Payer avec mon solde":"Payer maintenant"}</span><i>{money(finalTotal)}</i><LockKeyhole size={17}/></button>
            {message && <p className="wallet-message">{message}</p>}
            <p className="secure-note"><ShieldCheck size={15}/> Paiement de démonstration — aucune transaction ne sera débitée.</p>
          </form>
          {paid && <div className="checkout-success"><span><Check/></span><div><h3>Paiement confirmé.</h3><p>{method === "balance" ? `Nouveau solde : ${money(balance)}.` : "Votre commande est enregistrée."}</p></div></div>}
        </section>
        <aside className="order-summary">
          <p className="eyebrow dark">Votre commande</p>
          <h2>Un choix<br/><em>qui fait du bien.</em></h2>
          {gift ? <div className="summary-gift"><span>KOOM HOME</span><strong>{money(gift)}</strong><p>Carte cadeau numérique</p></div> : cart.items.length>0 ? <div className="checkout-cart-list">{cart.items.map(item=><div className="summary-product" key={`${item.slug}-${item.choice}`}><img src={item.image} alt={item.name}/><div><h3>{item.name}</h3><p>{item.choice}</p><div className="checkout-qty"><button type="button" onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity-1)}>−</button><span>{item.quantity}</span><button type="button" onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity+1)}>+</button><button type="button" className="checkout-remove" onClick={()=>cart.setQuantity(item.slug,item.choice,0)} aria-label={`Supprimer ${item.name}`}><Trash2 size={13}/></button></div></div><strong>{money(item.price*item.quantity)}</strong></div>)}</div> : <div className="summary-product"><img src={product.images[0]} alt={product.name}/><div><h3>{product.name}</h3><p>{product.detail}</p><span>Quantité : 1</span></div><strong>{money(total)}</strong></div>}
          <div className="summary-lines"><p><span>Sous-total</span><strong>{money(total)}</strong></p>{discount>0&&<p><span>Code {coupon}</span><strong>−{money(discount)}</strong></p>}<p><span>Livraison</span><strong>{gift ? "Numérique" : total >= 100 ? "Offerte" : "4,95 €"}</strong></p></div>
          <div className="summary-total"><span>Total <i>TVA incluse</i></span><strong>{money(finalTotal)}</strong></div>
          <div className="summary-trust"><ShieldCheck/><p><strong>Achetez sereinement</strong><span>Paiement sécurisé · retours sous 30 jours</span></p></div>
        </aside>
      </div>
    </main>
  );
}
