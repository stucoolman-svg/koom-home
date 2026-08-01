"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Heart, Menu, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { catalog, money } from "../catalog";

const filters = ["Tout", "Chambre", "Chambre enfant", "Salle de bain", "Salon"];

export default function CollectionsPage() {
  const query = useSearchParams();
  const initial = query.get("categorie");
  const [filter, setFilter] = useState(initial && filters.includes(initial) ? initial : "Tout");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    setFilter(initial && filters.includes(initial) ? initial : "Tout");
  }, [initial]);
  const filtered = useMemo(() => catalog.filter((product) => {
    const categoryMatch = filter === "Tout" || product.category === filter || (filter === "Chambre" && product.category === "Chambre enfant");
    const searchMatch = product.name.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [filter, search]);

  return (
    <main className="collections-page">
      <header className="detail-header collection-header">
        <button className="icon-button detail-menu" aria-label="Menu"><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><Link href="/contact" className="contact-header-link">Nous contacter</Link><Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link><button className="icon-button" aria-label="Rechercher"><Search size={19}/></button><button className="icon-button bag-button" aria-label="Panier"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>

      <section className="collection-hero collection-hero-visual">
        <img src="/koom-collection-products-v2.png" alt="La collection Koom Home assortie dans une chambre"/>
        <Link href="/produit/housse-motif-harmonie-florale-rose" className="shop-spot spot-duvet" aria-label="Découvrir la housse de couette florale"><i/><span>Housse florale</span></Link>
        <Link href="/produit/serviette-de-bain-coton-eponge" className="shop-spot spot-towels" aria-label="Découvrir les serviettes en coton"><i/><span>Serviettes coton</span></Link>
        <Link href="/produit/coussin-texture-raye-noir-terracotta" className="shop-spot spot-cushion" aria-label="Découvrir le coussin rayé noir et terracotta"><i/><span>Coussin rayé</span></Link>
        <span className="shop-room-label">Découvrir les pièces</span>
      </section>

      <button className="mobile-filter-trigger" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16}/><span>Filtrer la collection</span><i>{filter === "Tout" ? "Toutes" : filter}</i></button>
      <div className="catalog-layout">
        <aside className="catalog-sidebar">
          <div className="sidebar-number">{String(filtered.length).padStart(2, "0")}</div>
          <p className="eyebrow dark">Affiner la sélection</p>
          <label className="catalog-search"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher…"/></label>
          <div className="sidebar-filter">
            <h3>Les pièces</h3>
            {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}><span>{item}</span><i>{item === "Tout" ? catalog.length : catalog.filter((p) => p.category === item || (item === "Chambre" && p.category === "Chambre enfant")).length}</i></button>)}
          </div>
          <div className="sidebar-note"><span>✦</span><p>Chaque pièce est choisie pour sa matière, son usage et sa capacité à durer.</p></div>
        </aside>
        <section className="catalog-results">
          <div className="catalog-results-head"><span>{filtered.length} produits</span><button>Trier : sélection Koom</button></div>
          <div className="catalog-grid">
          {filtered.map((product, index) => (
          <motion.article className="catalog-card" key={product.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * .04, .25) }}>
            <div className="catalog-card-image">
              <Link href={`/produit/${product.slug}`}>
                <img src={product.images[0]} alt={product.name} className="primary"/>
                <img src={product.images[1] ?? product.images[0]} alt="" className="secondary"/>
              </Link>
              {product.salePrice && <span className="sale-badge">−{Math.round((1-product.salePrice/product.price)*100)}%</span>}
              <button className={`favorite ${favorites.includes(product.slug) ? "active" : ""}`} onClick={() => setFavorites((items) => items.includes(product.slug) ? items.filter((slug) => slug !== product.slug) : [...items, product.slug])} aria-label="Ajouter aux favoris"><Heart size={18} fill={favorites.includes(product.slug) ? "currentColor" : "none"}/></button>
              <Link href={`/produit/${product.slug}`} className="discover-product"><span>Découvrir</span><ArrowRight size={15}/></Link>
            </div>
            <div className="catalog-card-info"><div><p>{product.category}</p><h2><Link href={`/produit/${product.slug}`}>{product.name}</Link></h2><span>{product.detail}</span></div><strong className={product.salePrice ? "sale" : ""}>{product.salePrice && <s>{money(product.price)}</s>}{money(product.salePrice ?? product.price)}</strong></div>
          </motion.article>
          ))}
          </div>
        </section>
      </div>
      {filtered.length === 0 && <div className="catalog-empty"><p>Aucune pièce ne correspond à votre recherche.</p><button onClick={() => { setSearch(""); setFilter("Tout"); }}>Voir toute la collection</button></div>}

      <AnimatePresence>
        {filtersOpen && <>
          <motion.div className="filter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFiltersOpen(false)}/>
          <motion.aside className="mobile-filter-sheet" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ ease: [0.22, 1, 0.36, 1] }}>
            <button className="close" onClick={() => setFiltersOpen(false)}><X/></button>
            <p className="eyebrow dark">Filtrer la collection</p>
            <label className="catalog-search"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une pièce…"/></label>
            <div className="mobile-filter-options">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => { setFilter(item); setFiltersOpen(false); }}><span>{item}</span><i>{item === "Tout" ? catalog.length : catalog.filter((p) => p.category === item || (item === "Chambre" && p.category === "Chambre enfant")).length}</i></button>)}</div>
          </motion.aside>
        </>}
      </AnimatePresence>

      <footer className="catalog-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <p className="footer-manifesto">Choisir moins.<br/><em>Habiter mieux.</em></p>
        <Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>
    </main>
  );
}
