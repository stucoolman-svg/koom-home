export type Product = {
  name: string;
  slug: string;
  category: string;
  detail: string;
  price: number;
  salePrice?: number;
  sizes: string[];
  images: string[];
};

export const catalog: Product[] = [
  {
    name: "Housse Harmonie",
    slug: "housse-harmonie",
    category: "Chambre enfant",
    detail: "Parure enfant · 140 × 200 cm",
    price: 39.95,
    salePrice: 31.96,
    sizes: ["140 × 200 cm"],
    images: ["/editorial-housse-harmonie-v2.png", ...[2, 3, 4].map((n) => `/editorial-products/housse-harmonie/0${n}.webp`)],
  },
  {
    name: "Motif Harmonie Azur",
    slug: "housse-motif-harmonie-azur",
    category: "Chambre",
    detail: "Housse estivale · Bleu azur",
    price: 75,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/editorial-harmonie-azur-v2.png", ...[2, 3, 4].map((n) => `/editorial-products/housse-motif-harmonie-azur/0${n}.webp`)],
  },
  {
    name: "Motif Harmonie Florale Rose",
    slug: "housse-motif-harmonie-florale-rose",
    category: "Chambre",
    detail: "Housse florale · Rose poudré",
    price: 75,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/koom-hero-florale-v2.png", ...[2, 3].map((n) => `/editorial-products/housse-motif-harmonie-florale-rose/0${n}.webp`)],
  },
  {
    name: "Élégance Bleutée",
    slug: "housse-motif-elegance-bleutee",
    category: "Chambre enfant",
    detail: "Parure enfant · Bleu doux",
    price: 39.95,
    salePrice: 31.96,
    sizes: ["140 × 200 cm"],
    images: ["/editorial-elegance-bleutee-v2.png", ...[2, 3, 4].map((n) => `/editorial-products/housse-motif-elegance-bleutee/0${n}.webp`)],
  },
  {
    name: "Serviette de bain coton éponge",
    slug: "serviette-de-bain-coton-eponge",
    category: "Salle de bain",
    detail: "Coton éponge · 70 × 140 cm",
    price: 9.95,
    sizes: ["Blanc", "Gris", "Pêche", "Camel", "Gris clair"],
    images: ["/editorial-bain-v2.png", ...[2, 3, 4, 5].map((n) => `/editorial-products/serviette-de-bain-coton-eponge/0${n}.webp`)],
  },
  {
    name: "Coussin rectangulaire losanges bleu",
    slug: "coussin-rectangulaire-losanges-bleu-pompons",
    category: "Salon",
    detail: "Coton tissé · 30 × 50 cm",
    price: 7.95,
    sizes: ["30 × 50 cm"],
    images: ["/editorial-coussin-losanges-bleu-v2.png", "/editorial-products/coussin-rectangulaire-losanges-bleu-pompons/02.webp"],
  },
  {
    name: "Coussin tissé losanges bleu",
    slug: "coussin-tisse-losanges-bleu",
    category: "Salon",
    detail: "Coton tissé · 45 × 45 cm",
    price: 6.95,
    sizes: ["45 × 45 cm"],
    images: ["/editorial-coussin-tisse-bleu-v2.png", "/editorial-products/coussin-tisse-losanges-bleu/02.webp"],
  },
  {
    name: "Coussin ethnique noir & jaune",
    slug: "coussin-ethnique-noir-jaune-pompons",
    category: "Salon",
    detail: "Coton à pompons · 45 × 45 cm",
    price: 6.95,
    sizes: ["45 × 45 cm"],
    images: ["/editorial-coussin-ethnique-v2.png", "/editorial-products/coussin-ethnique-noir-jaune-pompons/02.webp"],
  },
  {
    name: "Coussin rayé camel à pompons",
    slug: "coussin-rectangulaire-raye-camel-pompons",
    category: "Salon",
    detail: "Coton tissé · 30 × 50 cm",
    price: 7.95,
    sizes: ["30 × 50 cm"],
    images: ["/editorial-coussin-camel-v2.png", "/editorial-products/coussin-rectangulaire-raye-camel-pompons/02.webp"],
  },
  {
    name: "Coussin texturé beige & ocre",
    slug: "coussin-texture-beige-ocre",
    category: "Salon",
    detail: "Coton texturé · 30 × 50 cm",
    price: 7.95,
    sizes: ["30 × 50 cm"],
    images: ["/editorial-coussin-beige-ocre-v2.png", "/editorial-products/coussin-texture-beige-ocre/02.webp"],
  },
  {
    name: "Coussin rayé noir & terracotta",
    slug: "coussin-texture-raye-noir-terracotta",
    category: "Salon",
    detail: "Coton texturé · 30 × 50 cm",
    price: 7.95,
    sizes: ["30 × 50 cm"],
    images: ["/editorial-coussin-noir-terracotta-v2.png", "/editorial-products/coussin-texture-raye-noir-terracotta/02.webp"],
  },
  {
    name: "Coussin tufté multicolore",
    slug: "coussin-tufte-multicolore-pompons",
    category: "Salon",
    detail: "Coton tufté à pompons · 30 × 50 cm",
    price: 7.95,
    sizes: ["30 × 50 cm"],
    images: ["/editorial-salon-v2.png", "/editorial-products/coussin-tufte-multicolore-pompons/02.webp"],
  },
];

export const money = (value: number) =>
  `${value.toLocaleString("fr-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
