"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return <main className="login-page password-reset-page">
    <header className="login-header"><Link href="/" className="brand">KOOM <span>HOME</span></Link><Link href="/login" className="account-back"><ArrowLeft size={15}/> Retour à la connexion</Link></header>
    <section className="reset-shell">
      <div className="reset-art"><img src="/koom-collection-real-products-v3.png" alt="Sélection Koom Home"/><div><p className="eyebrow">Votre espace Koom</p><h1>On vous<br/><em>retrouve.</em></h1><span>Un lien sécurisé suffit pour reprendre le fil de votre maison.</span></div></div>
      <section className="reset-panel"><ShieldCheck/><p className="eyebrow dark">Mot de passe oublié</p><h2>Réinitialisez votre<br/><em>accès en douceur.</em></h2>{sent ? <div className="reset-success"><ShieldCheck size={19}/><div><strong>Vérifiez votre boîte mail.</strong><p>Si un compte existe pour {email}, un lien de réinitialisation vient d’être envoyé.</p></div><Link href="/login">Retour à la connexion <ArrowRight size={15}/></Link></div> : <><p>Indiquez l’adresse associée à votre compte. Nous vous enverrons un lien sécurisé pour choisir un nouveau mot de passe.</p><form onSubmit={submit}><label>Adresse e-mail<div><Mail size={17}/><input required type="email" value={email} onChange={event=>setEmail(event.target.value)} placeholder="vous@exemple.be" autoComplete="email"/></div></label><button type="submit">Envoyer le lien sécurisé <ArrowRight size={17}/></button></form><small>Vous vous souvenez de votre mot de passe ? <Link href="/login">Se connecter</Link></small></>}</section>
    </section>
  </main>;
}
