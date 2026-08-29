"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";

const languages = [
  { code: "fr", label: "Français", flag: "fr" }, { code: "nl", label: "Nederlands", flag: "nl" },
  { code: "en", label: "English", flag: "gb" }, { code: "de", label: "Deutsch", flag: "de" },
  { code: "es", label: "Español", flag: "es" }, { code: "it", label: "Italiano", flag: "it" },
];

const ignored = new Set(["SCRIPT", "STYLE", "SVG", "PATH", "INPUT", "TEXTAREA", "SELECT", "OPTION", "CODE", "PRE"]);

async function translateDocument(target:string) {
  if (target === "fr") return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node.textContent?.trim() || "";
    const parent = node.parentElement;
    if (text.length > 1 && parent && !ignored.has(parent.tagName) && !parent.closest("[data-no-translate]")) nodes.push(node as Text);
  }
  for (let index=0;index<nodes.length;index+=45) {
    const batch = nodes.slice(index,index+45);
    const texts = batch.map(item => item.textContent?.trim() || "");
    try {
      const response = await fetch("/api/translate", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ target, texts }) });
      const data = await response.json() as { translations?: string[] };
      data.translations?.forEach((text, itemIndex) => { if (text) batch[itemIndex].textContent = text; });
    } catch { /* The original French copy remains visible if the service is unavailable. */ }
  }
}

export default function LanguagePicker() {
  const [open, setOpen] = useState(false); const [current, setCurrent] = useState("fr"); const root = useRef<HTMLDivElement>(null);
  useEffect(() => { const saved = window.localStorage.getItem("koom-language") || "fr"; setCurrent(saved); document.documentElement.lang = saved; if(saved!=="fr") window.setTimeout(()=>translateDocument(saved),120); const close = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); }; window.addEventListener("mousedown", close); return () => window.removeEventListener("mousedown", close); }, []);
  const select = (code:string) => { window.localStorage.setItem("koom-language", code); document.cookie=`koom-language=${code}; path=/; max-age=31536000; SameSite=Lax`; document.documentElement.lang = code; window.dispatchEvent(new Event("koom-language")); setOpen(false); if(code===current)return; window.location.reload(); };
  const active = languages.find(language => language.code === current) || languages[0];
  return <div className="language-picker" ref={root} data-no-translate><button className="language-trigger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Choisir la langue"><img src={`https://flagcdn.com/w40/${active.flag}.png`} alt=""/><span>{active.code.toUpperCase()}</span><ChevronDown size={13}/></button>{open && <div className="language-menu"><div><Languages size={15}/><span>Choisir votre langue</span></div>{languages.map(language => <button key={language.code} onClick={() => select(language.code)}><img src={`https://flagcdn.com/w40/${language.flag}.png`} alt=""/><span>{language.label}</span>{current === language.code && <Check size={14}/>}</button>)}</div>}</div>;
}
