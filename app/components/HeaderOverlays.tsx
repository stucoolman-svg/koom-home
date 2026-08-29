"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, LogOut, Search, UserRound, X } from "lucide-react";
import { catalog, money } from "../catalog";

type Props = { menuOpen: boolean; searchOpen: boolean; closeMenu: () => void; closeSearch: () => void };

export function HeaderOverlays({ menuOpen, searchOpen, closeMenu, closeSearch }: Props) {
  const [term, setTerm] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const results = useMemo(() => {
    const query = term.trim().toLocaleLowerCase("fr-BE");
    return query ? catalog.filter((product) => `${product.name} ${product.detail} ${product.category}`.toLocaleLowerCase("fr-BE").includes(query)).slice(0, 6) : [];
  }, [term]);

  useEffect(() => { if (searchOpen) setTerm(""); }, [searchOpen]);
  useEffect(() => {
    const syncAccount = () => setAccountEmail(window.localStorage.getItem("koom-account-email") || "");
    syncAccount();
    window.addEventListener("koom-auth", syncAccount);
    window.addEventListener("storage", syncAccount);
    return () => { window.removeEventListener("koom-auth", syncAccount); window.removeEventListener("storage", syncAccount); };
  }, []);

  const closeAll = () => { closeMenu(); closeSearch(); };
  const logout = () => {
    window.localStorage.removeItem("koom-account-email");
    window.dispatchEvent(new Event("koom-auth"));
    closeMenu();
    window.location.assign("/");
  };
  const accountName = accountEmail ? accountEmail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) : "";

  return <AnimatePresence>
    {(menuOpen || searchOpen) && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeAll}/>} 
    {menuOpen && <motion.aside className="drawer menu-drawer universal-menu" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}>
      <button className="close" onClick={closeMenu} aria-label="Fermer"><X/></button>
      <p className="eyebrow dark">Explorer Koom Home</p>
      <Link href="/collections?categorie=Chambre" onClick={closeMenu}>Chambre</Link>
      <Link href="/collections?categorie=Salle%20de%20bain" onClick={closeMenu}>Le bain</Link>
      <Link href="/collections?categorie=Salon" onClick={closeMenu}>Le salon</Link>
      <Link href="/carte-cadeau" onClick={closeMenu}>Carte Koom Home</Link>
      {accountEmail ? <section className="drawer-account">
        <span>{accountName.slice(0, 2).toUpperCase()}</span>
        <div><small>Connecté en tant que</small><strong>{accountName}</strong><Link href="/compte" onClick={closeMenu}>Voir mon compte <ArrowRight size={14}/></Link></div>
        <button onClick={logout} aria-label="Se déconnecter"><LogOut size={17}/></button>
      </section> : <Link href="/login" className="drawer-login" onClick={closeMenu}><UserRound size={17}/> Se connecter</Link>}
      <div className="drawer-foot">Koom Home · Bruxelles</div>
    </motion.aside>}
    {searchOpen && <motion.div className="search-panel universal-search" initial={{ y: "-100%", opacity: .5 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: .5 }}>
      <button className="close" onClick={closeSearch} aria-label="Fermer"><X/></button>
      <div className="search-panel-heading"><p className="eyebrow dark">Recherche Koom Home</p><span>Collection & idées maison</span></div>
      <div className="search-line"><Search size={24}/><input autoFocus value={term} onChange={event => setTerm(event.target.value)} placeholder="Housse, serviette, coussin…"/><button type="button" onClick={() => setTerm("")} aria-label="Effacer">{term && <X size={18}/>}</button></div>
      {!term ? <div className="search-empty"><p>Recherches populaires</p><div>{["Parure", "Serviette", "Coussin", "Chambre enfant"].map(item => <button type="button" key={item} onClick={() => setTerm(item)}>{item}</button>)}</div></div> : <div className="search-results"><div className="search-results-head"><p>{results.length ? `${results.length} pièce${results.length > 1 ? "s" : ""} trouvée${results.length > 1 ? "s" : ""}` : "Aucune pièce trouvée"}</p><Link href={`/collections?q=${encodeURIComponent(term)}`} onClick={closeSearch}>Voir tout <ArrowRight size={14}/></Link></div>{results.length ? <div className="search-result-list">{results.map(product => <Link key={product.slug} href={`/produit/${product.slug}`} onClick={closeSearch}><img src={product.images[0]} alt=""/><span><small>{product.category}</small><strong>{product.name}</strong><em>{product.detail}</em></span><b>{money(product.salePrice ?? product.price)}</b><ArrowRight size={15}/></Link>)}</div> : <div className="search-no-results"><span>KOOM</span><p>Essayez « housse », « bain » ou « coussin ».</p></div>}</div>}
    </motion.div>}
  </AnimatePresence>;
}
