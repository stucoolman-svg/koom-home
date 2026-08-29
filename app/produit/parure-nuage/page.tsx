"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { HeaderOverlays } from "../../components/HeaderOverlays";

const gallery = [
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=92",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=92",
  "https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=1400&q=92",
];

const colors = [
  { name: "Ivoire", value: "#e8e1d5" },
  { name: "Sable", value: "#c6b49e" },
  { name: "Argile", value: "#9e6f58" },
  { name: "Sauge", value: "#879080" },
];

export default function ProductPage() {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("240 × 220 cm");
  const [color, setColor] = useState("Ivoire");
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState("matiere");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <main className="product-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20} strokeWidth={1.4}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions">
          <button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19} strokeWidth={1.4}/></button>
          <button className="icon-button bag-button" aria-label="Panier" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} strokeWidth={1.4}/><span>{cartOpen ? quantity : 0}</span>
          </button>
        </div>
      </header>

      <section className="product-stage">
        <div className="product-gallery">
          <motion.div className="gallery-main interactive-gallery" onClick={() => setActiveImage((activeImage + 1) % gallery.length)} role="button" tabIndex={0} aria-label="Afficher l’image suivante" initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}>
            <AnimatePresence mode="wait"><motion.img key={activeImage} src={gallery[activeImage]} alt={`Parure Nuage, vue ${activeImage + 1}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/></AnimatePresence>
            <span className="gallery-count">{String(activeImage + 1).padStart(2,"0")} / 03</span>
            <span className="tap-image-hint">Cliquer pour changer <ArrowRight size={13}/></span>
          </motion.div>
          <div className="gallery-pair">
            <img src={gallery[1]} alt="Détail du tissu de la Parure Nuage"/>
            <div className="gallery-note"><span>Une nuit<br/>plus douce</span><i>100% coton</i></div>
            <img src={gallery[2]} alt="Parure Nuage dans un intérieur naturel"/>
          </div>
        </div>

        <motion.aside className="product-panel" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .65 }}>
          <div className="product-breadcrumb">Chambre <span>/</span> Housses de couette</div>
          <div className="product-title-row">
            <div><p className="eyebrow dark">L’icône Koom</p><h1>Parure<br/><em>Nuage</em></h1></div>
            <button className={`detail-heart ${favorite ? "active" : ""}`} onClick={() => setFavorite(!favorite)} aria-label="Ajouter aux favoris">
              <Heart fill={favorite ? "currentColor" : "none"} strokeWidth={1.2}/>
            </button>
          </div>
          <p className="product-price">149 € <span>TVA incluse</span></p>
          <p className="product-description">Une percale fraîche au premier contact, puis infiniment douce. Pensée pour les nuits lentes et les matins sans réveil.</p>

          <div className="selector-block">
            <div className="selector-label"><span>Couleur</span><strong>{color}</strong></div>
            <div className="color-list">
              {colors.map((item) => (
                <button key={item.name} className={color === item.name ? "selected" : ""} onClick={() => setColor(item.name)} aria-label={item.name}>
                  <i style={{ background: item.value }}/><span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="selector-block">
            <div className="selector-label"><span>Taille de la housse</span><a href="#guide">Guide des tailles</a></div>
            <div className="size-list">
              {["200 × 200 cm", "240 × 220 cm", "260 × 240 cm"].map((item) => (
                <button key={item} className={size === item ? "selected" : ""} onClick={() => setSize(item)}>{item}</button>
              ))}
            </div>
          </div>

          <div className="buy-row">
            <div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Retirer"><Minus size={14}/></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Ajouter"><Plus size={14}/></button></div>
            <button className="add-main" onClick={() => setCartOpen(true)}><span>Ajouter au panier</span><span>{149 * quantity} €</span></button>
          </div>
          <p className="stock-line"><i/><span>En stock · expédition sous 24–48 h</span></p>

          <div className="product-accordions">
            {[
              ["matiere", "Matière & sensation", "Percale 100% coton longues fibres, 120 fils/cm². Fraîche, respirante et de plus en plus douce lavage après lavage."],
              ["composition", "Ce qui est inclus", "1 housse de couette et 2 taies d’oreiller 65 × 65 cm, livrées dans une pochette en tissu réutilisable."],
              ["entretien", "Entretien & livraison", "Lavage à 40°C. Séchage doux. Livraison offerte dès 100 € et retours sous 30 jours."],
            ].map(([id, title, copy]) => (
              <div className="accordion" key={id}>
                <button onClick={() => setDetailsOpen(detailsOpen === id ? "" : id)}><span>{title}</span><ChevronDown size={17} className={detailsOpen === id ? "rotate" : ""}/></button>
                <AnimatePresence initial={false}>{detailsOpen === id && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{copy}</motion.p>}</AnimatePresence>
              </div>
            ))}
          </div>
        </motion.aside>
      </section>

      <section className="material-story">
        <div className="material-copy">
          <p className="eyebrow dark">Le toucher Koom</p>
          <h2>Frais comme l’air.<br/><em>Doux comme un souvenir.</em></h2>
          <p>Notre percale est tissée serrée pour offrir cette sensation nette et légère que l’on retrouve dans les plus belles maisons. Sans traitement superflu, elle respire naturellement.</p>
          <div className="material-facts"><span><strong>120</strong> fils / cm²</span><span><strong>100%</strong> coton</span><span><strong>OEKO</strong> certifié</span></div>
        </div>
        <div className="material-image"><img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=92" alt="Texture naturelle de la parure"/></div>
      </section>

      <section className="complete-look">
        <p className="eyebrow dark">À associer avec</p>
        <h2>Composez votre refuge.</h2>
        <div className="look-grid">
          {[
            ["Plaid Alba", "119 €", gallery[2]],
            ["Coussin Sienne", "59 €", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=88"],
            ["Drap-housse Nuage", "79 €", gallery[1]],
          ].map(([name, price, image], index) => (
            <article key={name} className={`look-card look-${index + 1}`}><img src={image} alt={name}/><div><h3>{name}</h3><span>{price}</span><button aria-label={`Ajouter ${name}`}><Plus size={15}/></button></div></article>
          ))}
        </div>
      </section>

      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>
      <footer className="detail-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <div><p>Votre maison,<br/><em>votre rythme.</em></p><Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link></div>
        <div className="detail-footer-links"><a href="#">Livraison & retours</a><a href="#">Nous contacter</a><a href="#">Instagram</a></div>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>

      <AnimatePresence>
        {cartOpen && <>
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}/>
          <motion.aside className="drawer cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
            <button className="close" onClick={() => setCartOpen(false)} aria-label="Fermer"><X/></button>
            <div className="cart-success"><span><Check/></span><p className="eyebrow dark">Ajouté à votre sélection</p><h2>Une belle nuit<br/>se prépare.</h2></div>
            <div className="cart-line detail-cart"><img src={gallery[0]} alt=""/><div><h3>Parure Nuage</h3><p>{color} · {size}</p><p>Quantité : {quantity}</p></div><strong>{149 * quantity} €</strong></div>
            <button className="checkout">Voir le panier · {149 * quantity} €</button>
            <button className="continue" onClick={() => setCartOpen(false)}>Continuer mes achats <ArrowRight size={15}/></button>
          </motion.aside>
        </>}
      </AnimatePresence>
    </main>
  );
}
