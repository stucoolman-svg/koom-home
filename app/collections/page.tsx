"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Heart, Menu, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { catalog, money } from "../catalog";

const filters = ["Tout", "Chambre", "Chambre enfant", "Salle de bain", "Salon"];

export default function CollectionsPage() {
  const query = useSearchParams();
  const initial = query.get("categorie");
  const [filter, setFilter] = useState(initial && filters.includes(initial) ? initial : "Tout");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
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
        <div className="header-actions"><button className="icon-button" aria-label="Rechercher"><Search size={19}/></button><button className="icon-button bag-button" aria-label="Panier"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>

      <section className="collection-hero">
        <div><p className="eyebrow dark">Le catalogue Koom</p><h1>Objets pour<br/><em>vivre doucement.</em></h1></div>
        <div className="collection-hero-note"><span>12</span><p>pièces choisies pour donner du caractère aux gestes du quotidien.</p></div>
      </section>

      <section className="catalog-toolbar">
        <div className="filter-row">
          <span><SlidersHorizontal size={15}/> Filtrer</span>
          {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <label className="catalog-search"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une pièce…"/></label>
      </section>

      <section className="catalog-grid">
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
      </section>
      {filtered.length === 0 && <div className="catalog-empty"><p>Aucune pièce ne correspond à votre recherche.</p><button onClick={() => { setSearch(""); setFilter("Tout"); }}>Voir toute la collection</button></div>}

      <footer className="catalog-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <p className="footer-manifesto">Choisir moins.<br/><em>Habiter mieux.</em></p>
        <Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>
    </main>
  );
}
