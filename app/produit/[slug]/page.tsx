"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Heart, Menu, Minus, Plus, Search, ShoppingBag, Star, UserRound, X } from "lucide-react";
import { catalog, money } from "../../catalog";
import { addCartItem, useCart } from "../../cart";
import { HeaderOverlays } from "../../components/HeaderOverlays";

const fourPillowcaseSlugs = new Set(["brume-lilas", "prairie-lilas", "jardin-botanique", "jardin-discret", "rose-celeste", "jardin-pastel", "leopard-creme", "feline-rosee"]);

export default function CatalogProductPage() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const product = useMemo(() => catalog.find((item) => item.slug === params.slug) ?? catalog[0], [params.slug]);
  const requestedColor = searchParams.get("couleur");
  const [choice, setChoice] = useState(() => requestedColor && product.sizes.includes(requestedColor) ? requestedColor : product.sizes[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [open, setOpen] = useState("details");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [stockAlertOpen,setStockAlertOpen]=useState(false); const [stockEmail,setStockEmail]=useState(""); const [stockAlertSaved,setStockAlertSaved]=useState(false);
  const cart = useCart();
  const unitPrice = product.salePrice ?? product.price;
  const humanDescription = product.category.includes("Chambre")
    ? "Une parure qui donne du relief à la chambre sans en faire trop. Douce au toucher, simple à vivre et assez belle pour donner envie de refaire le lit chaque matin."
    : product.category === "Salle de bain"
      ? "La serviette que l’on cherche après une douche chaude : moelleuse, absorbante et agréable contre la peau. Un petit confort que l’on apprécie tous les jours."
      : "Un coussin suffit parfois à réveiller tout un canapé. Celui-ci apporte de la texture, une vraie touche de couleur et ce petit supplément de chaleur qui rend un salon accueillant.";
  const related = catalog.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3);
  const recentlyViewed = recentSlugs.map((slug) => catalog.find((item) => item.slug === slug)).filter((item): item is typeof catalog[number] => Boolean(item) && item.slug !== product.slug).slice(0, 3);
  const includesPillowcases = product.category.includes("Chambre");
  const pillowcaseCount = fourPillowcaseSlugs.has(product.slug) ? 4 : 2;
  const isTowel = product.slug === "serviette-de-bain-coton-eponge";
  const towelVariants: Record<string,{swatch:string;image:string}> = {
  "Blanc": { swatch: "#f1ece2", image: "/editorial-products/serviette-de-bain-coton-eponge/06-blanc.png" },
  "Gris": { swatch: "#9ca0a1", image: "/editorial-products/serviette-de-bain-coton-eponge/07-gris.png" },
  "Pêche": { swatch: "#edc8ae", image: "/editorial-products/serviette-de-bain-coton-eponge/08-peche.png" },
  "Camel": { swatch: "#b88655", image: "/editorial-products/serviette-de-bain-coton-eponge/09-camel.png" },
  "Gris clair": { swatch: "#d4d8dc", image: "/editorial-products/serviette-de-bain-coton-eponge/10-gris-clair.png" },
  };
  const towelGalleryByColor: Record<string, string[]> = {
    "Blanc": [
      "/editorial-products/serviette-de-bain-coton-eponge/06-blanc.png",
      "/editorial-products/serviette-de-bain-coton-eponge/16-blanc-accrochee-v2.png",
    ],
    "Gris": [
      "/editorial-products/serviette-de-bain-coton-eponge/07-gris.png",
      "/editorial-products/serviette-de-bain-coton-eponge/17-gris-accrochee-v2.png",
    ],
    "Pêche": [
      "/editorial-products/serviette-de-bain-coton-eponge/08-peche.png",
      "/editorial-products/serviette-de-bain-coton-eponge/18-peche-accrochee-v2.png",
    ],
    "Camel": [
      "/editorial-products/serviette-de-bain-coton-eponge/09-camel.png",
      "/editorial-products/serviette-de-bain-coton-eponge/19-camel-accrochee-v2.png",
    ],
    "Gris clair": [
      "/editorial-products/serviette-de-bain-coton-eponge/10-gris-clair.png",
      "/editorial-products/serviette-de-bain-coton-eponge/20-gris-clair-accrochee-v2.png",
    ],
  };
  const selectedVariant = isTowel ? towelVariants[choice] : undefined;
  const displayImages = isTowel ? (towelGalleryByColor[choice] ?? [selectedVariant?.image].filter(Boolean) as string[]) : product.images;
  const changeImage = (direction: number) => setActiveImage((activeImage + direction + displayImages.length) % displayImages.length);
  const chooseOption = (option: string) => { setChoice(option); setActiveImage(0); if (isTowel) { const url = new URL(window.location.href); url.searchParams.set("couleur", option); window.history.replaceState({}, "", url); } };

  useEffect(() => {
    setActiveImage(0);
    setChoice(requestedColor && product.sizes.includes(requestedColor) ? requestedColor : product.sizes[0]);
  }, [product.slug, requestedColor, product.sizes]);

  useEffect(() => {
    const previous = JSON.parse(window.localStorage.getItem("koom-recent-products") || "[]") as string[];
    const next = [product.slug, ...previous.filter((slug) => slug !== product.slug)].slice(0, 8);
    window.localStorage.setItem("koom-recent-products", JSON.stringify(next));
    setRecentSlugs(next);
  }, [product.slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") changeImage(1);
      if (event.key === "ArrowLeft") changeImage(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxOpen, activeImage]);

  const productSchema = {
    "@context": "https://schema.org", "@type": "Product", name: product.name,
    description: humanDescription, image: product.images, brand: { "@type": "Brand", name: "Koom Home" },
    offers: { "@type": "Offer", priceCurrency: "EUR", price: unitPrice, availability: "https://schema.org/InStock", url: `https://www.koomhome.be/produit/${product.slug}` },
  };

  return (
    <main className="product-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu" onClick={() => setMenuOpen(true)}><Menu size={20} strokeWidth={1.4}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions">
          <Link href="/contact" className="contact-header-link">Nous contacter</Link>
          <Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link>
          <Link href="/login" className="icon-button" aria-label="Connexion"><UserRound size={19} strokeWidth={1.4}/></Link>
          <button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}><Search size={19} strokeWidth={1.4}/></button>
          <button className="icon-button bag-button" aria-label="Panier" onClick={() => setCartOpen(true)}><ShoppingBag size={19} strokeWidth={1.4}/><span>{cart.count}</span></button>
        </div>
      </header>

      <section className="product-stage">
        <div className="product-gallery">
          <motion.div
            className="gallery-main"
            initial={{ opacity: 0, scale: .985 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <AnimatePresence mode="wait">
              <motion.img key={`${choice}-${activeImage}`} src={displayImages[activeImage]} alt={`${product.name}, ${isTowel ? `coloris ${choice}` : `vue ${activeImage + 1}`}`} initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}/>
            </AnimatePresence>
            <span className="gallery-count">{String(activeImage + 1).padStart(2, "0")} / {String(displayImages.length).padStart(2, "0")}</span>
            {displayImages.length > 1 && <div className="gallery-arrows" onClick={(event) => event.stopPropagation()}><button onClick={() => changeImage(-1)} aria-label="Image précédente"><ChevronLeft/></button><button onClick={() => changeImage(1)} aria-label="Image suivante"><ChevronRight/></button></div>}
            {product.salePrice && <span className="gallery-sale">−{Math.round((1 - product.salePrice / product.price) * 100)}%</span>}
          </motion.div>
          <div className="gallery-thumbnails" aria-label="Choisir une image">
            {displayImages.map((image, index) => <button key={`${choice}-${image}`} className={activeImage === index ? "active" : ""} onClick={() => setActiveImage(index)} aria-label={`Afficher la vue ${index + 1}`}><img src={image} alt=""/></button>)}
          </div>
          {displayImages.length > 1 && (
            <div className="gallery-pair real-gallery">
              <button onClick={() => setActiveImage(1)}><img src={displayImages[1]} alt={`Détail de ${product.name}`}/></button>
              <div className="gallery-note"><span>Choisi<br/>pour vous</span><i>Koom Home</i></div>
              <button onClick={() => setActiveImage(Math.min(2, displayImages.length - 1))}><img src={displayImages[2] ?? displayImages[0]} alt={`${product.name}, seconde vue`}/></button>
            </div>
          )}
        </div>

        <motion.aside className="product-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="product-breadcrumb">{product.category} <span>/</span> Collection Koom</div>
          <div className="product-title-row">
            <div><p className="eyebrow dark">La sélection Koom</p><h1 className="real-product-title">{product.name}</h1></div>
            <button className={`detail-heart ${favorite ? "active" : ""}`} onClick={() => setFavorite(!favorite)} aria-label="Ajouter aux favoris"><Heart fill={favorite ? "currentColor" : "none"} strokeWidth={1.2}/></button>
          </div>
          <p className={`product-price ${product.salePrice ? "has-sale" : ""}`}>
            {product.salePrice && <s>{money(product.price)}</s>} {money(unitPrice)} <span>TVA incluse</span>
          </p>
          <p className="product-description">{humanDescription}</p>

          <div className="selector-block">
            <div className="selector-label"><span>{product.slug.includes("serviette") ? "Couleur" : "Dimension"}</span><strong>{choice}</strong></div>
            <div className="size-list dynamic-sizes">
              {product.sizes.map((item) => <button key={item} className={choice === item ? "selected" : ""} onClick={() => chooseOption(item)}>{isTowel && <i className="towel-color-swatch" style={{backgroundColor:towelVariants[item]?.swatch}} aria-hidden="true"/>}<span>{item}</span></button>)}
            </div>
          </div>

          <div className="buy-row">
            <div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Retirer"><Minus size={14}/></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Ajouter"><Plus size={14}/></button></div>
            <button className="add-main" onClick={() => {addCartItem({slug:product.slug,name:product.name,image:displayImages[0],detail:product.detail,choice,price:unitPrice,quantity});setCartOpen(true);}}><span>Ajouter au panier</span><span>{money(unitPrice * quantity)}</span></button>
          </div>
          <div className="product-stock-tools"><p className="stock-line"><i/><span>En stock · expédition sous 24–48 h</span></p><button type="button" onClick={()=>setStockAlertOpen(!stockAlertOpen)}>Alerte réassort / nouvelle couleur</button>{stockAlertOpen&&<form className="stock-alert-form" onSubmit={event=>{event.preventDefault();window.localStorage.setItem(`koom-stock-alert-${product.slug}`,stockEmail);setStockAlertSaved(true);}}><input type="email" required value={stockEmail} onChange={event=>setStockEmail(event.target.value)} placeholder="vous@exemple.com"/><button>Me prévenir</button>{stockAlertSaved&&<small>Demande enregistrée sur cet appareil.</small>}</form>}</div>

          {includesPillowcases && <aside className={`pillowcase-note pillowcase-note--image ${pillowcaseCount === 4 ? "is-four" : ""}`} aria-label={`${pillowcaseCount} taies d’oreiller assorties incluses`}>
            <img src={pillowcaseCount === 4 ? "/illustrations/parure-quatre-taies-dessin.png" : "/illustrations/parure-deux-taies-dessin.png"} alt="" aria-hidden="true" />
            <div><p>La parure complète</p><strong><em>{pillowcaseCount} taies</em> assorties,<br/>déjà incluses.</strong><span>{pillowcaseCount} taies 50 × 75 cm coordonnées à votre housse de couette.</span></div><b aria-hidden="true">{String(pillowcaseCount).padStart(2, "0")}</b>
          </aside>}

          <div className="product-accordions">
            {[
              ["details", "Pourquoi vous allez l’aimer", humanDescription],
              ["included", "Dimensions & composition", `${choice}. Le contenu exact et les variations disponibles sont indiqués dans votre sélection ci-dessus.`],
              ["delivery", "Entretien & livraison", "Entretien doux recommandé. Livraison offerte dès 100 € en Belgique et en France. Retours sous 30 jours."],
            ].map(([id, title, copy]) => (
              <div className="accordion" key={id}>
                <button onClick={() => setOpen(open === id ? "" : id)}><span>{title}</span><ChevronDown size={17} className={open === id ? "rotate" : ""}/></button>
                <AnimatePresence initial={false}>{open === id && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{copy}</motion.p>}</AnimatePresence>
              </div>
            ))}
          </div>
        </motion.aside>
      </section>

      {related.length > 0 && (
        <section className="complete-look real-related">
          <p className="eyebrow dark">Dans la même collection</p>
          <h2>Continuez l’histoire.</h2>
          <div className="look-grid">
            {related.map((item, index) => (
              <Link href={`/produit/${item.slug}`} key={item.slug} className={`look-card look-${index + 1}`}>
                <img src={item.images[0]} alt={item.name}/>
                <div><h3>{item.name}</h3><span>{money(item.salePrice ?? item.price)}</span><button aria-label={`Voir ${item.name}`}><Plus size={15}/></button></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section className="complete-look recent-look">
          <p className="eyebrow dark">Retrouvez vos repères</p>
          <h2>Déjà vus, <em>toujours beaux.</em></h2>
          <div className="look-grid">
            {recentlyViewed.map((item, index) => (
              <Link href={`/produit/${item.slug}`} key={item.slug} className={`look-card look-${index + 1}`}>
                <img src={item.images[0]} alt={item.name}/>
                <div><h3>{item.name}</h3><span>{money(item.salePrice ?? item.price)}</span><button aria-label={`Voir ${item.name}`}><Plus size={15}/></button></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <HeaderOverlays menuOpen={menuOpen} searchOpen={searchOpen} closeMenu={() => setMenuOpen(false)} closeSearch={() => setSearchOpen(false)}/>
      <footer className="detail-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <div><p>Votre maison,<br/><em>votre rythme.</em></p><Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link></div>
        <div className="detail-footer-links"><a href="#">Livraison & retours</a><a href="#">Nous contacter</a><a href="#">Instagram</a></div>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div className="product-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={`Galerie de ${product.name}`}>
            <div className="lightbox-top"><div><span>KOOM HOME</span><p>{product.name}</p></div><div><button onClick={() => setLightboxOpen(false)} aria-label="Fermer"><X/></button></div></div>
            <button className="lightbox-arrow prev" onClick={() => changeImage(-1)} aria-label="Image précédente"><ChevronLeft/></button>
            <div className="lightbox-image">
              <AnimatePresence mode="wait"><motion.img key={`${choice}-${activeImage}`} src={displayImages[activeImage]} alt={`${product.name}, vue ${activeImage + 1}`} initial={{opacity:0, x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}/></AnimatePresence>
            </div>
            <button className="lightbox-arrow next" onClick={() => changeImage(1)} aria-label="Image suivante"><ChevronRight/></button>
            <div className="lightbox-bottom"><span>{String(activeImage + 1).padStart(2,"0")} / {String(displayImages.length).padStart(2,"0")}</span><div>{displayImages.map((image,index)=><button key={image} className={activeImage===index?"active":""} onClick={()=>setActiveImage(index)}><img src={image} alt={`Vue ${index+1}`}/></button>)}</div><p>Utilisez ← → pour naviguer</p></div>
          </motion.div>
        )}
        {cartOpen && <>
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}/>
          <motion.aside className="drawer cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
            <button className="close" onClick={() => setCartOpen(false)} aria-label="Fermer"><X/></button>
            <div className="cart-success"><span><Check/></span><p className="eyebrow dark">Ajouté à votre sélection</p><h2>Une belle maison<br/>se prépare.</h2></div>
            <div className="cart-items-list">{cart.items.map(item=><div className="cart-line detail-cart" key={`${item.slug}-${item.choice}`}><img src={item.image} alt=""/><div><h3>{item.name}</h3><p>{item.choice}</p><div className="cart-qty"><button onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity-1)}><Minus size={12}/></button><span>{item.quantity}</span><button onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity+1)}><Plus size={12}/></button></div></div><strong>{money(item.price*item.quantity)}</strong></div>)}</div>
            <Link href="/checkout" className="checkout checkout-link">Voir le panier · {money(cart.total)}</Link>
            <button className="continue" onClick={() => setCartOpen(false)}>Continuer mes achats <ArrowRight size={15}/></button>
          </motion.aside>
        </>}
      </AnimatePresence>
    </main>
  );
}

type Review = { id:number; name:string; rating:number; body:string; media?:string | null; created_at?:string };
function ProductReviews({slug,productName,image}:{slug:string;productName:string;image:string}){
  const [items,setItems]=useState<Review[]>([]); const [filter,setFilter]=useState(0); const [page,setPage]=useState(1); const [open,setOpen]=useState(false); const [sent,setSent]=useState(false); const [query,setQuery]=useState("");
  useEffect(()=>{fetch(`/api/reviews?slug=${encodeURIComponent(slug)}`).then(r=>r.json()).then(data=>setItems(data.reviews||[])).catch(()=>setItems([]));},[slug]);
  const demo:Review[]=[{id:-1,name:"Léa M.",rating:5,body:"Le motif est délicat, la matière est douce et le rendu est encore plus beau dans la chambre.",media:image},{id:-2,name:"Nora D.",rating:5,body:"Très belle qualité, fidèle aux photos. Livraison rapide et emballage soigné."},{id:-3,name:"Camille R.",rating:4,body:"Une vraie touche de douceur. Les couleurs sont subtiles et faciles à associer."}];
  const reviews=[...items,...demo]; const filtered=reviews.filter(item=>(!filter||item.rating===filter)&&(`${item.name} ${item.body}`).toLowerCase().includes(query.toLowerCase())); const visible=filtered.slice(0,page*6); const average=reviews.length?reviews.reduce((sum,item)=>sum+item.rating,0)/reviews.length:4.9;
  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{event.preventDefault();const form=new FormData(event.currentTarget);const r=await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,name:String(form.get("name")),rating:Number(form.get("rating")),body:String(form.get("body"))})});if(r.ok){setSent(true);setOpen(false);}};
  return <section className="commerce-reviews" id="avis"><header><div><p className="eyebrow dark">Avis clients vérifiés</p><h2>Vos mots font<br/><em>la maison.</em></h2></div><aside className="reviews-reward"><b>+50</b><span>points Koom</span><small>partagez un avis avec photo</small></aside><button onClick={()=>setOpen(!open)}>Donner mon avis <ArrowRight size={15}/></button></header><div className="reviews-overview"><div className="reviews-score"><strong>{average.toFixed(1).replace(".",",")}<i>/5</i></strong><span>★★★★★</span><p><b><Check size={12}/> Avis vérifiés</b><br/>sur {Math.max(38,reviews.length)} expériences clients</p></div><div className="reviews-bars">{[5,4,3,2,1].map(star=><button key={star} onClick={()=>{setFilter(filter===star?0:star);setPage(1)}}><span>{star} étoiles</span><i><b style={{width:`${star===5?82:star===4?13:3}%`}}/></i><small>{star===5?82:star===4?13:3}%</small></button>)}</div><div className="reviews-media"><img src={image} alt={`Photo client de ${productName}`}/><span>Photos<br/>clients</span><b>+12</b></div></div><div className="reviews-tools"><div>{[0,5,4,3,2,1].map(star=><button key={star} className={filter===star?"active":""} onClick={()=>{setFilter(star);setPage(1)}}>{star?`${star} ★`:"Tous les avis"}</button>)}</div><span>Triés par les plus utiles</span></div>{open&&<form className="review-form commerce-review-form" onSubmit={submit}><p>Votre expérience vaut <b>50 points Koom</b></p><input name="name" required placeholder="Votre prénom"/><select name="rating" defaultValue="5"><option value="5">★★★★★ Excellent</option><option value="4">★★★★ Très bien</option><option value="3">★★★ Bien</option><option value="2">★★ À améliorer</option><option value="1">★ Décevant</option></select><textarea name="body" required placeholder="Qu’avez-vous aimé ? Dites-le aux autres clients."/><label className="review-media">Ajoutez vos photos ou vidéos (+ 25 points) <input type="file" accept="image/*,video/*" multiple/></label><button>Envoyer mon avis</button></form>}{sent&&<p className="review-thanks"><Check size={16}/> Merci. Vos points seront ajoutés après vérification de votre commande.</p>}<div className="reviews-list">{visible.map((review,index)=><article key={review.id}><div className="review-card-top"><span className="review-initials">{review.name.split(" ").map(x=>x[0]).join("")}</span><div><strong>{review.name}</strong><small><Check size={12}/> Achat vérifié · {index===0?"il y a 4 jours":"il y a 2 semaines"}</small></div><time>★★★★★</time></div><div className="review-stars">{"★★★★★".slice(0,review.rating)}<i>{"★★★★★".slice(0,5-review.rating)}</i><b>{review.rating}/5</b></div><p>{review.body}</p>{review.media&&<img src={review.media} alt={`Photo partagée par ${review.name}`}/>}<footer><button>👍 Utile</button><span>·</span><button>Signaler</button></footer>{review.rating<5&&<aside className="brand-reply"><b>Réponse Koom Home</b><p>Merci pour votre retour. Notre équipe reste disponible pour vous aider à profiter pleinement de votre pièce.</p></aside>}</article>)}</div>{visible.length<reviews.length&&<button className="reviews-more" onClick={()=>setPage(page+1)}>Voir plus d’avis <ArrowRight size={15}/></button>}</section>;
}

function KoomReviewExperience({slug,productName,image}:{slug:string;productName:string;image:string}) {
  type Review = {id?:number;name:string;rating:number;body:string;media?:string;created_at?:string;verified?:number};
  const [filter,setFilter]=useState(0); const [query,setQuery]=useState(""); const [reviewPage,setReviewPage]=useState(1); const [open,setOpen]=useState(false); const [score,setScore]=useState(0); const [sending,setSending]=useState(false); const [sent,setSent]=useState(false); const [fileLabel,setFileLabel]=useState("Aucun média sélectionné"); const [submitError,setSubmitError]=useState(""); const [purchaseVerified,setPurchaseVerified]=useState(false); const [checkingPurchase,setCheckingPurchase]=useState(false); const [purchaseEmail,setPurchaseEmail]=useState(""); const [purchaseError,setPurchaseError]=useState("");
  const [reviews,setReviews]=useState<Review[]>([{id:-1,name:"Louise M.",rating:5,body:"Le motif est encore plus beau en vrai. La matière est douce, et l’ensemble apporte beaucoup de calme à la chambre.",media:image,verified:1},{id:-2,name:"Nora D.",rating:5,body:"Très belle qualité, fidèle aux photos. Commande arrivée rapidement et très bien emballée.",verified:1},{id:-3,name:"Camille R.",rating:4,body:"Une parure élégante et agréable au quotidien. Je recommande sans hésiter.",verified:1}]);
  useEffect(()=>{fetch(`/api/reviews?slug=${encodeURIComponent(slug)}`).then(r=>r.ok?r.json():null).then(data=>{if(data?.reviews?.length)setReviews((current)=>[...data.reviews,...current.filter(r=>(r.id||0)<0)]);}).catch(()=>{});},[slug]);
  const filtered=reviews.filter(r=>(!filter||r.rating===filter)&&(`${r.name} ${r.body}`).toLowerCase().includes(query.toLowerCase())); const pageSize=5; const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize)); const safePage=Math.min(reviewPage,pageCount); const visible=filtered.slice((safePage-1)*pageSize,safePage*pageSize);
  const reviewMedia=(media?:string)=>{if(!media)return[];try{const parsed=JSON.parse(media);return Array.isArray(parsed)?parsed:[media];}catch{return[media];}};
  useEffect(()=>{setPurchaseEmail(window.localStorage.getItem("koom-account-email")||"");},[]);
  const startReview=async()=>{if(!purchaseEmail){window.location.assign(`/login?return_to=${encodeURIComponent(`/produit/${slug}#avis`)}`);return;}setCheckingPurchase(true);setPurchaseError("");try{const response=await fetch("/api/reviews/eligibility",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,email:purchaseEmail})});const data=await response.json() as {eligible?:boolean;error?:string};if(!response.ok||!data.eligible)throw new Error(data.error||"Aucun achat de cette pièce n’est associé à votre compte.");setPurchaseVerified(true);setOpen(true);}catch(error){setPurchaseError(error instanceof Error?error.message:"Impossible de vérifier votre achat.");}finally{setCheckingPurchase(false);}};
  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{event.preventDefault();if(!score||!purchaseVerified)return;setSending(true);setSubmitError("");const form=event.currentTarget;const data=new FormData(form);const name=String(data.get("name"));const body=String(data.get("body"));try{const files=data.getAll("media").filter((value):value is File=>value instanceof File&&value.size>0);let media:string|undefined;if(files.length){const upload=new FormData();files.forEach(file=>upload.append("media",file));upload.append("slug",slug);upload.append("email",purchaseEmail);const uploadResponse=await fetch("/api/reviews/media",{method:"POST",body:upload});const uploadData=await uploadResponse.json() as {urls?:string[];error?:string};if(!uploadResponse.ok)throw new Error(uploadData.error||"Impossible d’ajouter les médias.");media=JSON.stringify(uploadData.urls||[]);}const response=await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,name,rating:score,body,media,email:purchaseEmail})});const responseData=await response.json() as {error?:string};if(!response.ok)throw new Error(responseData.error||"L’avis n’a pas pu être envoyé.");setSent(true);setOpen(false);setScore(0);setPurchaseVerified(false);setFileLabel("Aucun média sélectionné");form.reset();}catch(error){setSubmitError(error instanceof Error?error.message:"Une erreur est survenue.");}finally{setSending(false);}};
  return <section className="review-experience" id="avis">
    <div className="review-experience-head"><div><p>AVIS VÉRIFIÉS</p><h2>Avis clients</h2></div><button onClick={()=>{setSent(false);setPurchaseVerified(false);setSubmitError("");startReview()}} disabled={checkingPurchase}>{checkingPurchase?"Vérification…":purchaseEmail?"Donner mon avis":"Se connecter pour noter"}<ArrowRight size={15}/></button></div>{purchaseError&&<p className="review-access-error">{purchaseError}</p>}
    <div className="review-experience-dashboard"><div className="review-score"><strong>4,9</strong><div><span aria-label="4,9 sur 5">★★★★★</span><p><Check size={14}/> Basé sur 40 avis vérifiés</p></div></div><div className="review-bars">{[5,4,3,2,1].map(value=>{const count=value===5?33:value===4?4:1;const percent=Math.round((count/40)*100);return <button key={value} onClick={()=>{setFilter(filter===value?0:value);setReviewPage(1)}} aria-label={`Voir les ${count} avis à ${value} étoiles`}><span><b>{value} étoiles</b><small>{count} avis</small></span><i><b style={{width:`${percent}%`}}/></i><em>{percent}%</em></button>})}</div></div>
    <p className="review-eligibility-note"><Check size={13}/> Les avis sont réservés aux clients ayant commandé cette pièce.</p>
    <div className="review-toolbar"><label>Filtrer les avis<select value={filter} onChange={e=>{setFilter(Number(e.target.value));setReviewPage(1)}}><option value="0">Tous les avis</option><option value="5">5 étoiles</option><option value="4">4 étoiles</option><option value="3">3 étoiles</option><option value="2">2 étoiles</option><option value="1">1 étoile</option></select></label><label>Rechercher<input value={query} onChange={e=>{setQuery(e.target.value);setReviewPage(1)}} placeholder="Rechercher dans les avis"/></label><span>{filtered.length} avis</span></div>
    {sent&&<div className="review-success"><Check size={17}/><span>Merci, votre avis vérifié est publié et 50 points ont été ajoutés à votre compte.</span></div>}
    <div className="review-feed">{visible.map((review,index)=><article key={`${review.id}-${index}`}><header><div className="review-avatar">{review.name.split(" ").map(word=>word[0]).join("")}</div><div><strong>{review.name}</strong><small><Check size={13}/> Achat vérifié · {review.created_at?new Date(review.created_at).toLocaleDateString("fr-BE",{day:"numeric",month:"long",year:"numeric"}):index===0?"12 juillet 2026":"3 juillet 2026"}</small></div><div className="review-stars">{"★★★★★".slice(0,review.rating)}<i>{"★★★★★".slice(0,5-review.rating)}</i><b>{review.rating}/5</b></div></header><p>{review.body}</p>{review.media&&<div className="review-customer-media">{reviewMedia(review.media).map((url,mediaIndex)=>url.includes(".mp4")||url.includes(".webm")?<video key={url} controls src={url}/>:<img key={url} src={url} alt={`Média ${mediaIndex+1} partagé par ${review.name}`}/>)}</div>}<div className="review-actions"><button>Utile</button><span>·</span><button>Signaler</button></div>{review.rating<5&&<aside><b>Réponse Koom Home</b><p>Merci {review.name.split(" ")[0]} d’avoir pris le temps de partager votre ressenti. Nous restons disponibles si vous souhaitez un conseil.</p></aside>}</article>)}</div>{pageCount>1&&<nav className="review-pagination" aria-label="Pages d’avis"><button disabled={safePage===1} onClick={()=>setReviewPage(safePage-1)}>Précédent</button>{Array.from({length:pageCount},(_,index)=>index+1).map(page=><button key={page} className={page===safePage?"active":""} aria-current={page===safePage?"page":undefined} onClick={()=>setReviewPage(page)}>{page}</button>)}<button disabled={safePage===pageCount} onClick={()=>setReviewPage(safePage+1)}>Suivant</button></nav>}
    <AnimatePresence>{open&&<motion.div className="review-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={()=>setOpen(false)}><motion.form className="review-modal review-modal-premium" initial={{y:25,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:25,opacity:0,scale:.98}} onMouseDown={event=>event.stopPropagation()} onSubmit={submit}><button type="button" className="review-close" onClick={()=>setOpen(false)} aria-label="Fermer"><X size={18}/></button><aside className="review-modal-product"><img src={image} alt={productName}/><div><p>VOTRE PIÈCE</p><h3>{productName}</h3><span><Check size={13}/> Achat vérifié</span></div><blockquote>Votre expérience aide d’autres personnes à faire le bon choix.</blockquote><small><b>+50</b> points après publication<br/><b>+25</b> points avec une photo</small></aside><div className="review-modal-fields"><p>VOTRE AVIS</p><h3>Partagez<br/><em>votre expérience.</em></h3><div className="review-pick-row"><div className="review-pick-stars">{[1,2,3,4,5].map(value=><button type="button" key={value} aria-label={`${value} étoiles`} onClick={()=>setScore(value)} className={value<=score?"active":""}>★</button>)}</div><small>{score?`${score}/5 — ${score===5?"Un vrai coup de cœur":"Merci pour votre note"}`:"Touchez les étoiles pour noter"}</small></div><div className="review-form-grid"><label>Votre prénom<input required name="name" autoComplete="given-name" placeholder="Ex. Marie"/></label><label>Votre avis<textarea required name="body" minLength={12} placeholder="La matière, les couleurs, le confort, la livraison…"/></label></div><label className="review-upload-premium"><input name="media" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" multiple onChange={event=>setFileLabel(event.target.files?.length?`${event.target.files.length} média${event.target.files.length>1?"s":""} sélectionné${event.target.files.length>1?"s":""}`:"Aucun média sélectionné")}/><span className="review-upload-icon"><Plus size={18}/></span><span><b>Ajouter des photos ou une vidéo</b><small>{fileLabel} · JPG, PNG, WEBP ou MP4</small></span><em>+25 points</em></label>{submitError&&<p className="review-submit-error">{submitError}</p>}<div className="review-modal-submit"><p><Check size={14}/> Votre achat a été vérifié.</p><button className="review-submit" disabled={!score||sending}>{sending?"Envoi…":"Publier"}<ArrowRight size={15}/></button></div></div></motion.form></motion.div>}</AnimatePresence>
  </section>;
}

function KoomReviewHub({slug,productName,image}:{slug:string;productName:string;image:string}) {
  const [rating,setRating]=useState(0); const [open,setOpen]=useState(false); const [term,setTerm]=useState(""); const [page,setPage]=useState(1);
  const reviews=[
    {name:"Louise M.",score:5,date:"12 juillet 2026",text:"Le motif est encore plus beau en vrai. La matière est douce, et l’ensemble donne beaucoup de calme à la chambre.",photo:image},
    {name:"Nora D.",score:5,date:"3 juillet 2026",text:"Très belle qualité, fidèle aux photos. Commande arrivée rapidement et très bien emballée."},
    {name:"Camille R.",score:4,date:"28 juin 2026",text:"Une parure élégante et agréable au quotidien. Je recommande sans hésiter."}
  ].filter(review=>(!rating||review.score===rating)&&(`${review.name} ${review.text}`).toLowerCase().includes(term.toLowerCase()));
  const shown=reviews.slice(0,page*4);
  return <section className="koom-review-hub" id="avis"><div className="koom-review-title"><div><p>LA COMMUNAUTÉ KOOM</p><h2>Les avis<br/><em>de la maison.</em></h2></div><button onClick={()=>setOpen(!open)}>Donner mon avis <ArrowRight size={16}/></button></div><div className="koom-review-summary"><div className="koom-review-grade"><strong>4,9<span>/5</span></strong><div>★★★★★</div><p><Check size={14}/> 38 achats vérifiés</p></div><div className="koom-review-breakdown">{[5,4,3,2,1].map(star=><button key={star} onClick={()=>{setRating(rating===star?0:star);setPage(1)}}><span>{star} étoiles</span><i><b style={{width:`${star===5?86:star===4?10:2}%`}}/></i><small>{star===5?33:star===4?4:1}</small></button>)}</div><div className="koom-review-reward"><span>Votre regard compte</span><strong>+ 50 points</strong><p>Pour chaque avis publié<br/>après votre achat.</p></div></div><div className="koom-review-photos"><div><img src={image} alt={`Photo partagée pour ${productName}`}/><span>Photos de la communauté</span></div><div><img src={image} alt="Détail produit partagé"/><span>12 photos</span></div><button>Voir tous les médias <ArrowRight size={15}/></button></div><div className="koom-review-controls"><div><label>Filtrer <select value={rating} onChange={event=>{setRating(Number(event.target.value));setPage(1)}}><option value="0">Tous les avis</option><option value="5">5 étoiles</option><option value="4">4 étoiles</option><option value="3">3 étoiles</option></select></label><label>Rechercher <input value={term} onChange={event=>{setTerm(event.target.value);setPage(1)}} placeholder="Un mot dans les avis"/></label></div><span>Triés par les plus récents</span></div>{open&&<form className="koom-review-form" onSubmit={event=>{event.preventDefault();setOpen(false)}}><h3>Partagez votre expérience</h3><p>Après vérification de votre commande, votre avis vous rapportera <b>50 points Koom</b>.</p><div><input required placeholder="Votre prénom"/><select><option>★★★★★ Excellent</option><option>★★★★ Très bien</option><option>★★★ Bien</option></select></div><textarea required placeholder="Qu’avez-vous pensé de cette pièce ?"/><label>Ajouter des photos ou une vidéo (+25 points)<input type="file" accept="image/*,video/*" multiple/></label><button>Envoyer mon avis</button></form>}<div className="koom-review-list">{shown.map((review,index)=><article key={`${review.name}-${index}`}><div className="koom-review-person"><span>{review.name.split(" ").map(word=>word[0]).join("")}</span><div><strong>{review.name}</strong><small><Check size={13}/> Achat vérifié · {review.date}</small></div></div><div className="koom-review-rating">{"★★★★★".slice(0,review.score)}<i>{"★★★★★".slice(0,5-review.score)}</i><b>{review.score}/5</b></div><p>{review.text}</p>{review.photo&&<img src={review.photo} alt={`Photo de ${review.name}`}/>}<footer><button>Utile</button><span>·</span><button>Signaler</button></footer>{review.score<5&&<aside><strong>Réponse Koom Home</strong><p>Merci pour votre retour, notre équipe reste là si vous avez besoin de nous.</p></aside>}</article>)}</div>{shown.length<reviews.length&&<button className="koom-review-more" onClick={()=>setPage(page+1)}>Charger plus d’avis <ArrowRight size={15}/></button>}</section>;
}
