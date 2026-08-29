"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Settings2, X } from "lucide-react";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [personalization, setPersonalization] = useState(true);
  useEffect(() => { if (!window.localStorage.getItem("koom-cookie-choice")) setOpen(true); }, []);
  const save = (choice: "all" | "essential" | "custom") => { window.localStorage.setItem("koom-cookie-choice", JSON.stringify({ choice, analytics: choice === "all" ? true : choice === "essential" ? false : analytics, personalization: choice === "all" ? true : choice === "essential" ? false : personalization })); window.dispatchEvent(new Event("koom-cookie-ready")); setOpen(false); };
  if (!open) return null;
  return <div className="cookie-layer" role="dialog" aria-modal="true" aria-label="Vos préférences cookies"><section className={`cookie-popover ${settings ? "is-settings" : ""}`}>
    <button className="cookie-close" onClick={() => save("essential")} aria-label="Fermer"><X size={16}/></button>
    <div className="cookie-illustration"><img src="/cookie-sleeper.png" alt="Un petit cookie endormi"/></div>
    {!settings ? <><div className="cookie-copy"><p className="eyebrow dark">Un cookie avant de dormir</p><h2>Votre maison,<br/><em>vos choix.</em></h2><p>Nous utilisons quelques cookies pour que Koom Home reste douce à parcourir et pour mieux comprendre ce qui vous plaît.</p></div><div className="cookie-actions"><button className="cookie-accept" onClick={() => save("all")}>Tout accepter <Check size={15}/></button><button onClick={() => save("essential")}>Essentiels seulement</button><button className="cookie-manage" onClick={() => setSettings(true)}><Settings2 size={14}/> Personnaliser</button></div><p className="cookie-legal"><Link href="/informations/cookies">En savoir plus sur nos cookies</Link></p></> : <><div className="cookie-copy"><p className="eyebrow dark">Vos préférences</p><h2>Choisissez ce<br/><em>qui vous ressemble.</em></h2></div><div className="cookie-options"><label><span><strong>Essentiels</strong><small>Panier, sécurité et connexion.</small></span><i className="cookie-lock">Toujours actifs</i></label><label><span><strong>Mesure d’audience</strong><small>Pour améliorer la boutique.</small></span><button className={analytics ? "on" : ""} onClick={() => setAnalytics(!analytics)} aria-label="Mesure d’audience"><i/></button></label><label><span><strong>Personnalisation</strong><small>Pour des sélections plus justes.</small></span><button className={personalization ? "on" : ""} onClick={() => setPersonalization(!personalization)} aria-label="Personnalisation"><i/></button></label></div><div className="cookie-actions cookie-settings-actions"><button className="cookie-accept" onClick={() => save("custom")}>Enregistrer mes choix <Check size={15}/></button><button onClick={() => setSettings(false)}><ChevronDown size={15}/> Retour</button></div></>}
  </section></div>;
}
