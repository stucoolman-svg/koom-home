"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";

const languages = [
  { code:"fr", label:"Français", flag:"fr", question:"Vous préférez naviguer en français ?" },
  { code:"nl", label:"Nederlands", flag:"nl", question:"Wilt u verdergaan in het Nederlands?" },
  { code:"en", label:"English", flag:"gb", question:"Would you like to browse in English?" },
  { code:"de", label:"Deutsch", flag:"de", question:"Möchten Sie auf Deutsch weitersurfen?" },
  { code:"es", label:"Español", flag:"es", question:"¿Quieres navegar en español?" },
  { code:"it", label:"Italiano", flag:"it", question:"Vuoi navigare in italiano?" },
];

const cookie = (name:string) => document.cookie.split("; ").find(item=>item.startsWith(`${name}=`))?.split("=")[1];

export default function LanguageSuggestion() {
  const [language,setLanguage]=useState<(typeof languages)[number]|null>(null);
  const [expanded,setExpanded]=useState(false);
  useEffect(()=>{
    const decide=()=>{
      if(!window.localStorage.getItem("koom-cookie-choice") || cookie("koom-language-choice") || window.localStorage.getItem("koom-language")) return;
      const browser=(navigator.languages?.[0]||navigator.language||"fr").toLowerCase().split("-")[0];
      setLanguage(languages.find(item=>item.code===browser)||languages[0]);
    };
    decide(); window.addEventListener("koom-cookie-ready",decide); return()=>window.removeEventListener("koom-cookie-ready",decide);
  },[]);
  const remember=(code:string)=>{document.cookie="koom-language-choice=1; path=/; max-age=31536000; SameSite=Lax";window.localStorage.setItem("koom-language",code);document.cookie=`koom-language=${code}; path=/; max-age=31536000; SameSite=Lax`;document.documentElement.lang=code;setLanguage(null);window.location.reload();};
  const dismiss=()=>{document.cookie="koom-language-choice=1; path=/; max-age=31536000; SameSite=Lax";setLanguage(null);};
  if(!language)return null;
  return <div className="language-suggestion-layer" role="dialog" aria-modal="true" aria-label="Préférence de langue"><section className="language-suggestion"><button className="language-suggestion-close" onClick={dismiss} aria-label="Fermer"><X size={15}/></button><button type="button" className="language-suggestion-art" onClick={()=>setExpanded(!expanded)} aria-label="Choisir une autre langue"><img src={`https://flagcdn.com/w160/${language.flag}.png`} alt={language.label}/><span>Changer</span></button><p>Bienvenue chez Koom Home</p><h2>{language.question}</h2><div className="language-suggestion-picker"><button className="language-suggestion-current" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded}><img src={`https://flagcdn.com/w40/${language.flag}.png`} alt=""/><span>{language.label}</span><ChevronDown size={16}/></button>{expanded&&<div className="language-suggestion-list">{languages.map(item=><button key={item.code} className={item.code===language.code?"selected":""} onClick={()=>remember(item.code)}><img src={`https://flagcdn.com/w40/${item.flag}.png`} alt=""/><span>{item.label}</span>{item.code===language.code&&<Check size={14}/>}</button>)}</div>}</div><button className="language-suggestion-accept" onClick={()=>remember(language.code)}>Continuer en {language.label} <Check size={15}/></button></section></div>;
}
