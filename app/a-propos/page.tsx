"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Menu, Search, ShoppingBag } from "lucide-react";
import { HeaderOverlays } from "../components/HeaderOverlays";

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <main className="about-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions"><Link href="/contact" className="contact-header-link">Nous contacter</Link><Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link><button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19}/></button><button className="icon-button bag-button"><ShoppingBag size={19}/><span>0</span></button></div>
      </header>
      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>

      <section className="about-hero">
        <div className="about-hero-image"><img src="/koom-hero-florale-v2.png" alt="La parure florale Koom Home dans une chambre lumineuse"/></div>
        <div className="about-hero-copy"><p className="eyebrow dark">Notre histoire</p><h1>La maison<br/>comme <em>œuvre de vie.</em></h1><p>Koom Home est née à Bruxelles d’une conviction simple : votre chambre mérite la même attention qu’un artisan porte à son œuvre.</p><span>Bruxelles · depuis 2025</span></div>
      </section>

      <section className="about-origin">
        <div className="origin-mark">K</div>
        <div><p className="eyebrow dark">Les origines</p><h2>Chaque nuit compte.<br/><em>Chaque textile aussi.</em></h2><p>Née d’une passion pour le textile et le bien-être, Koom Home sélectionne chaque motif avec soin : des imprimés qui tiennent dans le temps, des matières qui gagnent en douceur au fil des lavages et des pièces capables de changer l’atmosphère d’une chambre.</p><p>Depuis notre dépôt de Molenbeek-Saint-Jean, nous imaginons une maison vivante, accueillante et profondément personnelle.</p></div>
      </section>

      <section className="about-values">
        <article><span>01</span><h3>Le détail compte.</h3><p>Chaque collection est choisie pour apporter du bonheur aux gestes ordinaires.</p></article>
        <article><span>02</span><h3>Ancrage bruxellois.</h3><p>Fiers de nos racines locales, nous livrons aujourd’hui dans toute l’Europe.</p></article>
        <article><span>03</span><h3>Qualité durable.</h3><p>Nos produits sont testés pour le confort, la tenue des couleurs et la vie après lavage.</p></article>
      </section>

      <section className="about-editorial">
        <div className="about-editorial-copy"><p className="eyebrow dark">Notre manière de faire</p><h2>Choisir avec<br/><em>sensibilité.</em></h2><p>Nous ne cherchons pas à remplir la maison. Nous cherchons les pièces justes : celles que l’on remarque, que l’on touche et que l’on garde.</p><Link href="/collections" className="text-link">Découvrir la collection <ArrowRight size={16}/></Link></div>
        <div className="about-image-stack"><img src="/editorial-harmonie-azur-v2.png" alt="La collection chambre Koom Home"/><img src="/editorial-salon-v2.png" alt="Le coussin tufté Koom Home dans un salon chaleureux"/></div>
      </section>

      <section className="about-showroom"><div><p className="eyebrow">Où nous trouver</p><h2>Notre showroom,<br/><em>à Molenbeek.</em></h2><p>Rue Henri de Saegher 1a<br/>1080 Molenbeek-Saint-Jean, Belgique</p><Link href="/contact">Préparer votre visite <ArrowRight size={16}/></Link></div><span>KOOM<br/>HOME</span></section>
    </main>
  );
}
