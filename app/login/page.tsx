"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"login" | "create">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") || "").trim().toLowerCase();
    if (email) window.localStorage.setItem("koom-account-email", email);
    setSubmitted(true);
    const returnTo = searchParams.get("return_to");
    window.location.assign(returnTo && returnTo.startsWith("/") ? returnTo : "/compte");
  };

  return (
    <main className="login-page">
      <header className="login-header">
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <Link href="/" className="account-back"><ArrowLeft size={15}/> Retour boutique</Link>
      </header>

      <section className="login-shell">
        <div className="login-art">
          <img src="/koom-collection-real-products-v3.png" alt="Sélection de produits Koom Home dans une chambre"/>
          <div className="login-art-copy">
            <p className="eyebrow">Espace prive</p>
            <h1>Retrouvez vos douceurs.</h1>
            <span>Commandes, favoris, adresses et cartes cadeau, rassembles dans un compte calme.</span>
          </div>
          <div className="login-art-stamp"><span>01</span><p>La maison<br/>se choisit.</p></div>
        </div>

        <div className="login-panel">
          <div className="login-toggle" role="tablist" aria-label="Choisir le mode de connexion">
            <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Connexion</button>
            <button className={mode === "create" ? "active" : ""} onClick={() => setMode("create")}>Creer un compte</button>
          </div>
          <div className="login-heading">
            <UserRound/>
            <p className="eyebrow dark">{mode === "login" ? "Bon retour" : "Bienvenue chez Koom"}</p>
            <h2>{mode === "login" ? "Connectez-vous a votre espace." : "Creez votre compte maison."}</h2>
          </div>

          <form className="login-form" onSubmit={submit}>
            {mode === "create" && (
              <label><span>Nom complet</span><input type="text" placeholder="Amelie Martin" autoComplete="name" required/></label>
            )}
            <label><span>Adresse e-mail</span><div><Mail size={17}/><input name="email" type="email" placeholder="vous@exemple.be" autoComplete="email" required/></div></label>
            <label><span>Mot de passe</span><div><LockKeyhole size={17}/><input type={showPassword ? "text" : "password"} placeholder="Votre mot de passe" autoComplete={mode === "login" ? "current-password" : "new-password"} required/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Afficher le mot de passe"><Eye size={17}/></button></div></label>
            <div className="login-row">
              <label><input type="checkbox" defaultChecked/> <span>Rester connecte</span></label>
              <Link href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
            </div>
            <button type="submit" className="login-submit">
              {mode === "login" ? "Entrer dans mon compte" : "Creer mon compte"} <ArrowRight size={17}/>
            </button>
          </form>

          {submitted && <div className="login-success"><ShieldCheck size={17}/><span>Parfait. Votre espace Koom Home est pret.</span><Link href="/compte">Ouvrir mon compte <ArrowRight size={14}/></Link></div>}

          <div className="login-assurance">
            <ShieldCheck size={18}/>
            <p>Vos informations servent uniquement a simplifier vos commandes et votre suivi client.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
