"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Heart, Maximize2, Menu, Minus, Plus, Search, ShoppingBag, UserRound, X, ZoomIn, ZoomOut } from "lucide-react";
import { catalog, money } from "../../catalog";
import { addCartItem, useCart } from "../../cart";

export default function CatalogProductPage() {
  const params = useParams<{ slug: string }>();
  const product = useMemo(() => catalog.find((item) => item.slug === params.slug) ?? catalog[0], [params.slug]);
  const [choice, setChoice] = useState(product.sizes[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [open, setOpen] = useState("details");
  const cart = useCart();
  const unitPrice = product.salePrice ?? product.price;
  const humanDescription = product.category.includes("Chambre")
    ? "Une parure qui donne du relief à la chambre sans en faire trop. Douce au toucher, simple à vivre et assez belle pour donner envie de refaire le lit chaque matin."
    : product.category === "Salle de bain"
      ? "La serviette que l’on cherche après une douche chaude : moelleuse, absorbante et agréable contre la peau. Un petit confort que l’on apprécie tous les jours."
      : "Un coussin suffit parfois à réveiller tout un canapé. Celui-ci apporte de la texture, une vraie touche de couleur et ce petit supplément de chaleur qui rend un salon accueillant.";
  const related = catalog.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3);
  const changeImage = (direction: number) => setActiveImage((activeImage + direction + product.images.length) % product.images.length);

  useEffect(() => {
    setActiveImage(0);
    setChoice(product.sizes[0]);
  }, [product.slug, product.sizes]);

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

  return (
    <main className="product-page">
      <header className="detail-header">
        <button className="icon-button detail-menu" aria-label="Menu"><Menu size={20} strokeWidth={1.4}/></button>
        <Link href="/" className="detail-back"><ArrowLeft size={16}/> Retour à la maison</Link>
        <Link href="/" className="brand">KOOM <span>HOME</span></Link>
        <div className="header-actions">
          <Link href="/contact" className="contact-header-link">Nous contacter</Link>
          <Link href="/carte-cadeau" className="gift-header-pill">Carte cadeau</Link>
          <Link href="/login" className="icon-button" aria-label="Connexion"><UserRound size={19} strokeWidth={1.4}/></Link>
          <button className="icon-button" aria-label="Rechercher"><Search size={19} strokeWidth={1.4}/></button>
          <button className="icon-button bag-button" aria-label="Panier" onClick={() => setCartOpen(true)}><ShoppingBag size={19} strokeWidth={1.4}/><span>{cart.count}</span></button>
        </div>
      </header>

      <section className="product-stage">
        <div className="product-gallery">
          <motion.div
            className="gallery-main interactive-gallery"
            initial={{ opacity: 0, scale: .985 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setLightboxOpen(true)}
            onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setLightboxOpen(true); }}
            role="button"
            tabIndex={0}
            aria-label="Ouvrir la galerie en plein écran"
          >
            <AnimatePresence mode="wait">
              <motion.img key={activeImage} src={product.images[activeImage]} alt={`${product.name}, vue ${activeImage + 1}`} initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}/>
            </AnimatePresence>
            <span className="gallery-count">{String(activeImage + 1).padStart(2, "0")} / {String(product.images.length).padStart(2, "0")}</span>
            <span className="tap-image-hint"><Maximize2 size={13}/> Voir en plein écran</span>
            {product.images.length > 1 && <div className="gallery-arrows" onClick={(event) => event.stopPropagation()}><button onClick={() => changeImage(-1)} aria-label="Image précédente"><ChevronLeft/></button><button onClick={() => changeImage(1)} aria-label="Image suivante"><ChevronRight/></button></div>}
            {product.salePrice && <span className="gallery-sale">−{Math.round((1 - product.salePrice / product.price) * 100)}%</span>}
          </motion.div>
          <div className="gallery-thumbnails" aria-label="Choisir une image">
            {product.images.map((image, index) => <button key={image} className={activeImage === index ? "active" : ""} onClick={() => setActiveImage(index)} aria-label={`Afficher la vue ${index + 1}`}><img src={image} alt=""/></button>)}
          </div>
          {product.images.length > 1 && (
            <div className="gallery-pair real-gallery">
              <button onClick={() => setActiveImage(1)}><img src={product.images[1]} alt={`Détail de ${product.name}`}/></button>
              <div className="gallery-note"><span>Choisi<br/>pour vous</span><i>Koom Home</i></div>
              <button onClick={() => setActiveImage(Math.min(2, product.images.length - 1))}><img src={product.images[2] ?? product.images[0]} alt={`${product.name}, seconde vue`}/></button>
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
              {product.sizes.map((item) => <button key={item} className={choice === item ? "selected" : ""} onClick={() => setChoice(item)}>{item}</button>)}
            </div>
          </div>

          <div className="buy-row">
            <div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Retirer"><Minus size={14}/></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Ajouter"><Plus size={14}/></button></div>
            <button className="add-main" onClick={() => {addCartItem({slug:product.slug,name:product.name,image:product.images[0],detail:product.detail,choice,price:unitPrice,quantity});setCartOpen(true);}}><span>Ajouter au panier</span><span>{money(unitPrice * quantity)}</span></button>
          </div>
          <p className="stock-line"><i/><span>En stock · expédition sous 24–48 h</span></p>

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

      <footer className="detail-footer">
        <div className="footer-orbit" aria-hidden="true">K</div>
        <div><p>Votre maison,<br/><em>votre rythme.</em></p><Link href="/" className="brand footer-brand">KOOM <span>HOME</span></Link></div>
        <div className="detail-footer-links"><a href="#">Livraison & retours</a><a href="#">Nous contacter</a><a href="#">Instagram</a></div>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Bruxelles · Belgique</span></div>
      </footer>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div className="product-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={`Galerie de ${product.name}`}>
            <div className="lightbox-top"><div><span>KOOM HOME</span><p>{product.name}</p></div><div><button onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Réduire l’image" : "Agrandir l’image"}>{zoomed ? <ZoomOut/> : <ZoomIn/>}</button><button onClick={() => setLightboxOpen(false)} aria-label="Fermer"><X/></button></div></div>
            <button className="lightbox-arrow prev" onClick={() => changeImage(-1)} aria-label="Image précédente"><ChevronLeft/></button>
            <div className={`lightbox-image ${zoomed ? "zoomed" : ""}`} onClick={() => setZoomed(!zoomed)}>
              <AnimatePresence mode="wait"><motion.img key={activeImage} src={product.images[activeImage]} alt={`${product.name}, vue ${activeImage + 1}`} initial={{opacity:0, x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}/></AnimatePresence>
            </div>
            <button className="lightbox-arrow next" onClick={() => changeImage(1)} aria-label="Image suivante"><ChevronRight/></button>
            <div className="lightbox-bottom"><span>{String(activeImage + 1).padStart(2,"0")} / {String(product.images.length).padStart(2,"0")}</span><div>{product.images.map((image,index)=><button key={image} className={activeImage===index?"active":""} onClick={()=>setActiveImage(index)}><img src={image} alt={`Vue ${index+1}`}/></button>)}</div><p>Utilisez ← → pour naviguer</p></div>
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
