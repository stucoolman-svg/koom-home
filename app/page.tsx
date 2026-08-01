"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { catalog, money } from "./catalog";
import { addCartItem, useCart } from "./cart";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

const products = catalog;

const categories = [
  {
    title: "La chambre",
    eyebrow: "Votre meilleur endroit",
    image: "/editorial-harmonie-azur-v2.png",
  },
  {
    title: "Le bain",
    eyebrow: "Le doux après l’eau",
    image: "/editorial-bain-v2.png",
  },
  {
    title: "Le salon",
    eyebrow: "Un détail change tout",
    image: "/editorial-salon-v2.png",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart();
  const [favorites, setFavorites] = useState<number[]>([]);
  const [announcement, setAnnouncement] = useState("Livraison offerte dès 100 €");

  useEffect(() => {
    const onScroll = () => {
      document.body.dataset.scrolled = window.scrollY > 40 ? "true" : "false";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToCart = (name: string) => {
    const product=products.find(item=>item.name===name);if(product)addCartItem({slug:product.slug,name:product.name,image:product.images[0],detail:product.detail,choice:product.sizes[0],price:product.salePrice??product.price,quantity:1});
    setAnnouncement(`${name} ajouté au panier`);
    setCartOpen(true);
  };

  return (
    <main>
      <div className="announcement" role="status">
        <span>{announcement}</span>
        <span className="announcement-side">Retours sous 30 jours</span>
        <span className="announcement-side">Belgique · EUR</span>
      </div>

      <header className="site-header">
        <button className="icon-button mobile-only" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(true)}>
          <Menu size={21} strokeWidth={1.5} />
        </button>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#nouveautes">Nouveautés</a>
          <Link href="/collections?categorie=Chambre">Chambre</Link>
          <Link href="/collections?categorie=Salle%20de%20bain">Bain</Link>
          <Link href="/collections?categorie=Salon">Salon</Link>
          <Link href="/carte-cadeau" className="gift-nav">Carte cadeau <span>✦</span></Link>
        </nav>
        <a href="#" className="brand" aria-label="Koom Home, accueil">
          KOOM <span>HOME</span>
        </a>
        <div className="header-actions">
          <Link href="/contact" className="contact-header-link">Nous contacter</Link>
          <button className="icon-button" aria-label="Rechercher" onClick={() => setSearchOpen(true)}>
            <Search size={20} strokeWidth={1.45} />
          </button>
          <Link href="/login" className="icon-button desktop-icon" aria-label="Connexion">
            <UserRound size={20} strokeWidth={1.45} />
          </Link>
          <button className="icon-button bag-button" aria-label={`Panier, ${cart.count} articles`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={20} strokeWidth={1.45} />
            <span>{cart.count}</span>
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-shade" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Koom Home · Bruxelles</p>
          <h1>Rentrez.<br />Soufflez.</h1>
          <p className="hero-copy">
            Des parures qui changent l’ambiance d’une chambre<br className="desktop-break" /> et donnent vraiment envie de rentrer chez soi.
          </p>
          <a className="text-link light" href="#nouveautes">
            Trouver votre parure <ArrowRight size={17} />
          </a>
        </motion.div>
        <a className="hero-index" href="#nouveautes" aria-label="Défiler vers la sélection">
          <span>01</span><i /><span>04</span>
        </a>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow dark">Pourquoi Koom Home</p>
        <h2>Parce qu’on dort mieux<span>dans une chambre qu’on aime.</span></h2>
        <p>
          Nous choisissons des motifs qui ont du caractère, des couleurs faciles à vivre et des textiles
          agréables dès la première nuit. Rien de compliqué : juste de belles pièces pour se sentir bien chez soi.
        </p>
      </section>

      <section id="nouveautes" className="products section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">Nos coups de cœur</p>
            <h2>Vos chambres vont les aimer.</h2>
          </div>
          <Link href="/collections" className="text-link">Voir toute la collection <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product, index) => (
            <motion.article
              className="product-card"
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07, duration: 0.6 }}
            >
              <div className={`product-image-wrap product-tone-${product.category === "Salle de bain" ? "bain" : product.category === "Salon" ? "salon" : "chambre"}`}>
                <Link href={`/produit/${product.slug}`} aria-label={`Voir ${product.name}`}>
                  <img src={product.images[0]} alt={product.name} className="product-image product-image-primary" />
                  <img src={product.images[1] ?? product.images[0]} alt="" className="product-image product-image-hover" />
                </Link>
                <span className="product-room">{product.category === "Salle de bain" ? "Le bain" : product.category === "Salon" ? "Le salon" : "La chambre"}</span>
                {product.salePrice && <span className="sale-badge">Prix doux</span>}
                <button
                  className={`favorite ${favorites.includes(index) ? "active" : ""}`}
                  aria-label={favorites.includes(index) ? "Retirer des favoris" : "Ajouter aux favoris"}
                  onClick={() => setFavorites((all) => all.includes(index) ? all.filter((item) => item !== index) : [...all, index])}
                >
                  <Heart size={19} fill={favorites.includes(index) ? "currentColor" : "none"} strokeWidth={1.3} />
                </button>
                <button className="quick-add" onClick={() => addToCart(product.name)}>
                  <span>Ajouter au panier</span><Plus className="quick-add-icon" size={17}/>
                </button>
              </div>
              <div className="product-info">
                <div>
                  <h3><Link href={`/produit/${product.slug}`}>{product.name}</Link></h3>
                  <p>{product.detail}</p>
                </div>
                <span className={product.salePrice ? "sale-price" : ""}>
                  {product.salePrice ? <><s>{money(product.price)}</s>{money(product.salePrice)}</> : money(product.price)}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="catalog-cta">
          <Link href="/collections" className="catalog-button"><span>Voir tous les produits</span><ArrowRight size={17}/></Link>
          <p>{products.length} pièces choisies pour la chambre, le bain et le salon.</p>
        </div>
      </section>

      <section id="collection" className="story">
        <div className="story-image" />
        <motion.div
          className="story-card"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow dark">Harmonie Azur, en situation</p>
          <h2>Une parure.<br /><em>Et la chambre respire.</em></h2>
          <p>
            Son bleu frais apaise au premier regard, ses lignes claires agrandissent l’espace.
            Harmonie Azur ne décore pas simplement le lit : elle donne le ton à toute la pièce.
          </p>
          <Link className="text-link" href="/produit/housse-motif-harmonie-azur">Voir Harmonie Azur <ArrowRight size={16} /></Link>
        </motion.div>
      </section>

      <section id="maison" className="categories section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">Pour chaque moment</p>
            <h2>Ce qui rend la maison vraiment vôtre.</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link href={`/collections?categorie=${category.title === "Le bain" ? "Salle de bain" : category.title === "La chambre" ? "Chambre" : "Salon"}`} className="category-card" key={category.title}>
              <img src={category.image} alt="" />
              <div className="category-copy">
                <p>{category.eyebrow}</p>
                <h3>{category.title}</h3>
                <span>Découvrir <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="services">
        <div><span>01</span><h3>Livraison offerte</h3><p>Dès 80 € et expédition sous 24–48 h</p></div>
        <div><span>02</span><h3>Choisi pour durer</h3><p>Des couleurs et des matières qui vivent bien</p></div>
        <div><span>03</span><h3>Une vraie équipe</h3><p>À Bruxelles, disponible quand vous en avez besoin</p></div>
      </section>

      <div className="footer-shell">
        <section className="newsletter">
          <div className="newsletter-stamp" aria-hidden="true">KH</div>
          <div className="newsletter-copy">
            <p className="eyebrow">La lettre Koom</p>
            <h2>Un peu d’inspiration.<br /><em>Jamais de bruit.</em></h2>
          </div>
          <div className="newsletter-form-wrap">
            <p>Une à deux fois par mois, on vous écrit comme à un ami : nouvelles pièces, idées simples et belles chambres.</p>
            <form onSubmit={(event) => { event.preventDefault(); setAnnouncement("Merci, bienvenue chez Koom Home"); }}>
              <label className="sr-only" htmlFor="email">Votre adresse e-mail</label>
              <input id="email" type="email" placeholder="Votre adresse e-mail" required />
              <button type="submit" aria-label="S’inscrire à la newsletter"><ArrowRight size={19} /></button>
            </form>
            <p className="privacy">En vous inscrivant, vous acceptez notre politique de confidentialité.</p>
          </div>
        </section>

        <footer>
        <div className="footer-orbit" aria-hidden="true">K</div>
        <p className="footer-manifesto">On est bien,<br/><em>quand on est chez soi.</em></p>
        <a href="#" className="brand footer-brand">KOOM <span>HOME</span></a>
        <div className="footer-grid">
          <div><h4>Collections</h4><Link href="/collections?categorie=Chambre">Chambre</Link><Link href="/collections?categorie=Salle%20de%20bain">Bain</Link><Link href="/collections?categorie=Salon">Salon</Link><a href="#nouveautes">Nouveautés</a></div>
          <div><h4>Aide</h4><a href="#">Livraison & retours</a><a href="#">Guide des tailles</a><a href="#">Entretien</a><a href="#">Nous contacter</a></div>
          <div><h4>À propos</h4><Link href="/a-propos">Notre histoire</Link><a href="#">Nos matières</a><a href="#">Journal</a><Link href="/contact">Nous contacter</Link></div>
          <div><h4>Nous suivre</h4><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">TikTok</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Koom Home</span><span>Conditions · Confidentialité · Cookies</span><span>Belgique / EUR</span></div>
        </footer>
      </div>

      <AnimatePresence>
        {(menuOpen || searchOpen || cartOpen) && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setMenuOpen(false); setSearchOpen(false); setCartOpen(false); }} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.aside className="drawer menu-drawer" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ ease: [0.22, 1, 0.36, 1] }}>
            <button className="close" onClick={() => setMenuOpen(false)} aria-label="Fermer"><X /></button>
            <a href="#nouveautes" onClick={() => setMenuOpen(false)}>Nouveautés</a>
            <Link href="/collections?categorie=Chambre" onClick={() => setMenuOpen(false)}>Chambre</Link>
            <Link href="/collections?categorie=Salle%20de%20bain" onClick={() => setMenuOpen(false)}>Bain</Link>
            <Link href="/collections?categorie=Salon" onClick={() => setMenuOpen(false)}>Salon</Link>
            <Link href="/carte-cadeau" onClick={() => setMenuOpen(false)}>Carte cadeau</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Nous contacter</Link>
            <Link href="/login" className="drawer-account" onClick={() => setMenuOpen(false)}><UserRound size={18}/> Mon compte <ArrowRight size={16}/></Link>
            <div className="drawer-foot">Koom Home · Bruxelles</div>
          </motion.aside>
        )}
        {searchOpen && (
          <motion.div className="search-panel" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}>
            <button className="close" onClick={() => setSearchOpen(false)} aria-label="Fermer"><X /></button>
            <p className="eyebrow dark">Que recherchez-vous ?</p>
            <div className="search-line"><input autoFocus placeholder="Lin, housse, serviette…" /><Search size={28} strokeWidth={1.2} /></div>
            <p className="search-suggestions">Recherches populaires : <span>parure</span> <span>lin lavé</span> <span>plaid</span></p>
          </motion.div>
        )}
        {cartOpen && (
          <motion.aside className="drawer cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ ease: [0.22, 1, 0.36, 1] }}>
            <button className="close" onClick={() => setCartOpen(false)} aria-label="Fermer"><X /></button>
            <div className="drawer-title"><p className="eyebrow dark">Votre sélection</p><h2>Panier <span>{cart.count}</span></h2></div>
            {cart.count === 0 ? (
              <div className="empty-cart"><ShoppingBag size={34} strokeWidth={1} /><p>Votre panier attend ses essentiels.</p><button onClick={() => setCartOpen(false)}>Découvrir la collection</button></div>
            ) : (
              <div className="cart-content">
                <div className="cart-items-list">{cart.items.map(item=><div className="cart-line" key={`${item.slug}-${item.choice}`}><img src={item.image} alt=""/><div><h3>{item.name}</h3><p>{item.choice}</p><div className="quantity"><button onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity-1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>cart.setQuantity(item.slug,item.choice,item.quantity+1)}><Plus size={14}/></button></div></div><strong>{money(item.price*item.quantity)}</strong></div>)}</div>
                <div className="cart-total"><span>Sous-total</span><strong>{money(cart.total)}</strong></div>
                <Link href="/checkout" className="checkout checkout-link">Commander</Link>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </main>
  );
}
