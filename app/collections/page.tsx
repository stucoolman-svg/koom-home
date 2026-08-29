"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Heart, Menu, Search, ShoppingBag, SlidersHorizontal, UserRound, X } from "lucide-react";
import { catalog, money } from "../catalog";
import { HeaderOverlays } from "../components/HeaderOverlays";
import LanguagePicker from "../components/LanguagePicker";

const filters = ["Tout", "Chambre", "Chambre enfant", "Salle de bain", "Salon"];
const towelVariants = [
  { color: "Blanc", image: "/editorial-products/serviette-de-bain-coton-eponge/06-blanc.png", hoverImage: "/editorial-products/serviette-de-bain-coton-eponge/16-blanc-accrochee-v2.png" },
  { color: "Gris", image: "/editorial-products/serviette-de-bain-coton-eponge/07-gris.png", hoverImage: "/editorial-products/serviette-de-bain-coton-eponge/17-gris-accrochee-v2.png" },
  { color: "Pêche", image: "/editorial-products/serviette-de-bain-coton-eponge/08-peche.png", hoverImage: "/editorial-products/serviette-de-bain-coton-eponge/18-peche-accrochee-v2.png" },
  { color: "Camel", image: "/editorial-products/serviette-de-bain-coton-eponge/09-camel.png", hoverImage: "/editorial-products/serviette-de-bain-coton-eponge/19-camel-accrochee-v2.png" },
  { color: "Gris clair", image: "/editorial-products/serviette-de-bain-coton-eponge/10-gris-clair.png", hoverImage: "/editorial-products/serviette-de-bain-coton-eponge/20-gris-clair-accrochee-v2.png" },
];
const winterSlugs = new Set(["kaki-velours", "tartan-sauge", "housse-de-couette-motif-nuit-etoilee-bleu-reve"]);
const categoryHeroImages: Record<string, string> = {
  "Tout": "/koom-collection-products-v2.png",
  "Chambre": "/collection-hero-chambre.png",
  "Chambre enfant": "/collection-hero-chambre-enfant.png",
  "Salle de bain": "/collection-hero-salle-de-bain.png",
  "Salon": "/collection-hero-salon.png",
};

export default function CollectionsPage() {
  const query = useSearchParams();
  const initial = query.get("categorie");
  const initialSearch = query.get("q") ?? "";
  const [filter, setFilter] = useState(initial && filters.includes(initial) ? initial : "Tout");
  const [search, setSearch] = useState(initialSearch);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const categoryHeroImage = categoryHeroImages[filter] ?? categoryHeroImages.Tout;
  useEffect(() => {
    setFilter(initial && filters.includes(initial) ? initial : "Tout");
    setSearch(initialSearch);
  }, [initial, initialSearch]);
  useEffect(() => {
    const syncAccount = () => setAccountEmail(window.localStorage.getItem("koom-account-email") || "");
    syncAccount();
    window.addEventListener("koom-auth", syncAccount);
    return () => window.removeEventListener("koom-auth", syncAccount);
  }, []);
  const catalogWithVariants = useMemo(() => catalog.flatMap((product) => product.slug === "serviette-de-bain-coton-eponge" ? towelVariants.map((variant) => ({ ...product, variant: variant.color, variantImage: variant.image, variantHoverImage: variant.hoverImage })) : [{ ...product, variant: undefined, variantImage: undefined, variantHoverImage: undefined }]), []);
  const filtered = useMemo(() => catalogWithVariants.filter((product) => {
    const categoryMatch = filter === "Tout" || product.category === filter;
    const queryTerm = search.trim().toLocaleLowerCase("fr-BE");
    const keywords = queryTerm === "parure" ? ["parure", "housse", "chambre"] : queryTerm === "drap" ? ["drap", "housse", "chambre"] : queryTerm === "linge" ? ["linge", "housse", "serviette", "chambre", "bain"] : [queryTerm];
    const searchable = `${product.name} ${product.detail} ${product.category} ${product.variant ?? ""}`.toLocaleLowerCase("fr-BE");
    const searchMatch = !queryTerm || keywords.some((keyword) => searchable.includes(keyword));
    return categoryMatch && searchMatch;
  }), [catalogWithVariants, filter, search]);

  return (
    <main className="collections-page">
      <header className="detail-header collection-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><Link href="/contact" className="contact-header-link">Nous contacter</Link><Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link><LanguagePicker/><button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19}/></button><Link href={accountEmail ? "/compte" : "/login"} className="header-profile" aria-label={accountEmail ? "Ouvrir mon compte" : "Se connecter"}><span>{accountEmail ? accountEmail.slice(0,2).toUpperCase() : <UserRound size={15}/>}</span><b>{accountEmail ? accountEmail.split("@")[0] : "Se connecter"}<small>{accountEmail ? "Mon compte" : "Client Koom"}</small></b></Link><button className="icon-button bag-button" aria-label="Panier"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>

      <section className="collection-hero collection-hero-visual" data-category={filter}>
        <img src={categoryHeroImage} alt={`Collection Koom Home · ${filter === "Tout" ? "toutes les pièces" : filter}`}/>
        {filter === "Salle de bain" && <Link href="/produit/serviette-de-bain-coton-eponge?couleur=P%C3%AAche" className="shop-spot spot-towels-second" aria-label="Découvrir la serviette pêche"><i/><span>Serviette pêche</span></Link>}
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
            {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}><span>{item}</span><i>{item === "Tout" ? catalogWithVariants.length : catalogWithVariants.filter((p) => p.category === item).length}</i></button>)}
          </div>
          <div className="sidebar-note"><span>✦</span><p>Chaque pièce est choisie pour sa matière, son usage et sa capacité à durer.</p></div>
        </aside>
        <section className="catalog-results">
          <div className="catalog-results-head"><span>{filtered.length} produits</span><button>Trier : sélection Koom</button></div>
          <div className="catalog-grid">
          {filtered.map((product, index) => (
          <motion.article className="catalog-card" key={`${product.slug}-${product.variant ?? "default"}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * .04, .25) }}>
            <div className="catalog-card-image">
              <Link href={`/produit/${product.slug}${product.variant ? `?couleur=${encodeURIComponent(product.variant)}` : ""}`}>
                <img src={product.variantImage ?? product.images[0]} alt={`${product.name}${product.variant ? ` · ${product.variant}` : ""}`} className="primary"/>
                <img src={product.variantHoverImage ?? product.images[1] ?? product.variantImage ?? product.images[0]} alt="" className="secondary"/>
              </Link>
              {product.salePrice && <span className="sale-badge">−{Math.round((1-product.salePrice/product.price)*100)}%</span>}
              {winterSlugs.has(product.slug) && <span className="season-badge">Hiver</span>}
              <button className={`favorite ${favorites.includes(product.slug) ? "active" : ""}`} onClick={() => setFavorites((items) => items.includes(product.slug) ? items.filter((slug) => slug !== product.slug) : [...items, product.slug])} aria-label="Ajouter aux favoris"><Heart size={18} fill={favorites.includes(product.slug) ? "currentColor" : "none"}/></button>
              <Link href={`/produit/${product.slug}${product.variant ? `?couleur=${encodeURIComponent(product.variant)}` : ""}`} className="discover-product"><span>Découvrir</span><ArrowRight size={15}/></Link>
            </div>
            <div className="catalog-card-info"><div><p>{product.variant ? `Serviette · ${product.variant}` : product.category}</p><h2><Link href={`/produit/${product.slug}${product.variant ? `?couleur=${encodeURIComponent(product.variant)}` : ""}`}>{product.name}</Link></h2><span>{product.variant ? `${product.detail} · Coloris ${product.variant}` : product.detail}</span></div><strong className={product.salePrice ? "sale" : ""}>{product.salePrice && <s>{money(product.price)}</s>}{money(product.salePrice ?? product.price)}</strong></div>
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
            <div className="mobile-filter-options">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => { setFilter(item); setFiltersOpen(false); }}><span>{item}</span><i>{item === "Tout" ? catalogWithVariants.length : catalogWithVariants.filter((p) => p.category === item).length}</i></button>)}</div>
          </motion.aside>
        </>}
      </AnimatePresence>

      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>
      <footer className="catalog-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <p className="footer-manifesto">Choisir moins.<br/><em>Habiter mieux.</em></p>
        <Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>
    </main>
  );
}
