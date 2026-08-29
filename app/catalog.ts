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
    images: ["/editorial-bain-v2.png", ...[2, 3, 4, 5].map((n) => `/editorial-products/serviette-de-bain-coton-eponge/0${n}.webp`), "/editorial-products/serviette-de-bain-coton-eponge/06-blanc.png", "/editorial-products/serviette-de-bain-coton-eponge/07-gris.png", "/editorial-products/serviette-de-bain-coton-eponge/08-peche.png", "/editorial-products/serviette-de-bain-coton-eponge/09-camel.png", "/editorial-products/serviette-de-bain-coton-eponge/10-gris-clair.png", "/editorial-products/serviette-de-bain-coton-eponge/11-blanc-portant.png", "/editorial-products/serviette-de-bain-coton-eponge/12-peche-accrochee.png", "/editorial-products/serviette-de-bain-coton-eponge/13-camel-accrochee.png", "/editorial-products/serviette-de-bain-coton-eponge/14-gris-clair-accrochee.png", "/editorial-products/serviette-de-bain-coton-eponge/15-blanc-accrochee.png"],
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
  {
    name: "Brume Lilas",
    slug: "brume-lilas",
    category: "Chambre",
    detail: "Parure botanique · Lilas brumeux",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/brume-lilas/editorial.png", "/new-bedroom-products/brume-lilas/source-01.jpg", "/new-bedroom-products/brume-lilas/source-02.jpg"],
  },
  {
    name: "Prairie Lilas",
    slug: "prairie-lilas",
    category: "Chambre",
    detail: "Parure végétale · Lilas délicat",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/prairie-lilas/editorial.png", "/new-bedroom-products/prairie-lilas/source-01.jpg", "/new-bedroom-products/prairie-lilas/source-02.jpg"],
  },
  {
    name: "Jardin Botanique",
    slug: "jardin-botanique",
    category: "Chambre",
    detail: "Parure florale · Vert mousse",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/jardin-botanique/editorial.png", "/new-bedroom-products/jardin-botanique/source-01.jpg", "/new-bedroom-products/jardin-botanique/source-02.jpg"],
  },
  {
    name: "Jardin Discret",
    slug: "jardin-discret",
    category: "Chambre",
    detail: "Parure florale · Motif délicat",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/jardin-discret/editorial.png", "/new-bedroom-products/jardin-discret/source-01.jpg", "/new-bedroom-products/jardin-discret/source-02.jpg"],
  },
  {
    name: "Rose Céleste",
    slug: "rose-celeste",
    category: "Chambre",
    detail: "Parure florale · Rose poudré",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/rose-celeste/source-01.jpg", "/new-bedroom-products/rose-celeste/source-02.jpg"],
  },
  {
    name: "Kaki Velours",
    slug: "kaki-velours",
    category: "Chambre",
    detail: "Parure graphique · Kaki profond",
    price: 49.95,
    salePrice: 39.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/kaki-velours/source-01.jpg", "/new-bedroom-products/kaki-velours/source-02.jpg"],
  },
  {
    name: "Jardin Pastel",
    slug: "jardin-pastel",
    category: "Chambre",
    detail: "Parure botanique · Tons pastel",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/jardin-pastel/source-01.jpg", "/new-bedroom-products/jardin-pastel/source-02.jpg"],
  },
  {
    name: "Léopard Crème",
    slug: "leopard-creme",
    category: "Chambre",
    detail: "Parure animalière · Crème naturel",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/leopard-creme/source-01.jpg", "/new-bedroom-products/leopard-creme/source-02.jpg"],
  },
  {
    name: "Tartan Sauge",
    slug: "tartan-sauge",
    category: "Chambre",
    detail: "Parure à carreaux · Vert sauge",
    price: 49.95,
    salePrice: 39.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/tartan-sauge/source-01.jpg", "/new-bedroom-products/tartan-sauge/source-02.jpg"],
  },
  {
    name: "Féline Rosée",
    slug: "feline-rosee",
    category: "Chambre",
    detail: "Parure animalière · Rose doux",
    price: 69.95,
    salePrice: 64.95,
    sizes: ["160 × 200 cm", "180 × 200 cm"],
    images: ["/new-bedroom-products/feline-rosee/source-01.jpg", "/new-bedroom-products/feline-rosee/source-02.jpg"],
  },
];

const importedGallery = (slug: string) => [
  `/complete-catalog/${slug}/01.jpg`,
  `/complete-catalog/${slug}/02.jpg`,
];

const missingProducts: Product[] = [
  { name: "Savane Rose", slug: "savane-rose", category: "Saison", detail: "Parure estivale · Rose chaleureux", price: 60, salePrice: 49.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("savane-rose") },
  { name: "Coussin rayé noir et écru à pompons", slug: "coussin-raye-noir-ecru-pompons", category: "Salon", detail: "Coton tissé · 45 × 45 cm", price: 6.95, sizes: ["45 × 45 cm"], images: importedGallery("coussin-raye-noir-ecru-pompons") },
  { name: "Coussin rayé camel à pompons", slug: "coussin-raye-camel-pompons", category: "Salon", detail: "Coton tissé · 45 × 45 cm", price: 6.95, sizes: ["45 × 45 cm"], images: importedGallery("coussin-raye-camel-pompons") },
  { name: "Coussin losanges jaune", slug: "coussin-losanges-jaune", category: "Salon", detail: "Coton tissé · 45 × 45 cm", price: 6.95, sizes: ["45 × 45 cm"], images: importedGallery("coussin-losanges-jaune") },
  { name: "Carré Doux", slug: "housse-motif-carre-doux", category: "Chambre", detail: "Housse graphique · Tons naturels", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-carre-doux") },
  { name: "Motif Brume", slug: "housse-motif-brume", category: "Saison", detail: "Housse légère · Palette brumeuse", price: 60, salePrice: 49.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-brume") },
  { name: "Nuit Étoilée Bleu Rêve", slug: "housse-de-couette-motif-nuit-etoilee-bleu-reve", category: "Chambre", detail: "Housse imprimée · Bleu nuit", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-nuit-etoilee-bleu-reve") },
  { name: "Roses Rayures Élégantes", slug: "housse-de-couette-motif-roses-rayures-elegantes", category: "Chambre", detail: "Housse florale · Rayures poudrées", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-roses-rayures-elegantes") },
  { name: "Coussin rectangulaire losanges jaune à pompons", slug: "coussin-rectangulaire-losanges-jaune-pompons", category: "Salon", detail: "Coton tissé · 30 × 50 cm", price: 7.95, sizes: ["30 × 50 cm"], images: importedGallery("coussin-rectangulaire-losanges-jaune-pompons") },
  { name: "Fleurs Ciel Doux", slug: "housse-de-couette-motif-fleurs-ciel-doux", category: "Saison", detail: "Housse florale · Bleu ciel", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-fleurs-ciel-doux") },
  { name: "Harmonie Beige", slug: "housse-motif-harmonie-beige", category: "Chambre", detail: "Housse graphique · Beige naturel", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-harmonie-beige") },
  { name: "Azur Délicat", slug: "housse-motif-azur-delicat", category: "Saison", detail: "Housse légère · Bleu azur", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-azur-delicat") },
  { name: "Coussin tufté écru à pompons", slug: "coussin-tufte-ecru-pompons", category: "Salon", detail: "Coton tufté · 45 × 45 cm", price: 7.95, sizes: ["45 × 45 cm"], images: importedGallery("coussin-tufte-ecru-pompons") },
  { name: "Motif Plume", slug: "housse-motif-plume", category: "Chambre", detail: "Housse imprimée · Motif plume", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-plume") },
  { name: "Rayures Douces Harmonie Naturelle", slug: "housse-de-couette-motif-rayures-douces-harmonie-naturelle", category: "Chambre", detail: "Housse rayée · Tons naturels", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-rayures-douces-harmonie-naturelle") },
  { name: "Rêve Bleu", slug: "housse-motif-reve-bleu", category: "Saison", detail: "Housse imprimée · Bleu lumineux", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-reve-bleu") },
  { name: "Cœurs Passion Colorée", slug: "housse-de-couette-motif-coeurs-passion-coloree", category: "Chambre", detail: "Housse graphique · Couleurs passion", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-coeurs-passion-coloree") },
  { name: "Tulipe Douceur Rosée", slug: "housse-motif-tulipe-douceur-rosee", category: "Saison", detail: "Housse florale · Rose tendre", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-tulipe-douceur-rosee") },
  { name: "Géométrie Bleu Moderne", slug: "housse-de-couette-motif-geometrie-bleu-moderne", category: "Chambre", detail: "Housse graphique · Bleu moderne", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-geometrie-bleu-moderne") },
  { name: "Rosaces Élégance Classique", slug: "housse-de-couette-motif-rosaces-elegance-classique", category: "Chambre", detail: "Housse à rosaces · Élégance classique", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-de-couette-motif-rosaces-elegance-classique") },
  { name: "Motif Éclat Rose", slug: "housse-motif-eclat-rose", category: "Chambre", detail: "Housse graphique · Rose éclatant", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-eclat-rose") },
  { name: "Rosée Verte Élégance", slug: "housse-motif-rosee-verte-elegance", category: "Chambre", detail: "Housse florale · Vert rosée", price: 75, salePrice: 64.95, sizes: ["160 × 200 cm", "180 × 200 cm"], images: importedGallery("housse-motif-rosee-verte-elegance") },
];

catalog.push(...missingProducts);

const numbered = (slug: string, count: number) =>
  Array.from({ length: count }, (_, index) => `/original-complete/${slug}/${String(index + 1).padStart(2, "0")}.jpg`);
const photographed = (slug: string, files: string[]) =>
  files.map((file) => `/original-complete/${slug}/${file}`);

const completeOriginalGalleries: Record<string, string[]> = {
  "brume-lilas": photographed("brume-lilas", ["DSC02510.jpg", "DSC02547.jpg", "DSC02548.jpg", "DSC02553.jpg", "DSC02560.jpg"]),
  "feline-rosee": photographed("feline-rosee", ["DSC02349.jpg", "DSC02350.jpg", "DSC02354.jpg", "DSC02359.jpg", "DSC02361.jpg"]),
  "jardin-botanique": photographed("jardin-botanique", ["DSC02460.jpg", "DSC02465.jpg", "DSC02488.jpg", "DSC02499.jpg", "DSC02500.jpg"]),
  "jardin-discret": photographed("jardin-discret", ["DSC01892.jpg", "DSC01910.jpg", "DSC01920.jpg", "DSC01952.jpg"]),
  "jardin-pastel": photographed("jardin-pastel", ["DSC02376.jpg", "DSC02385.jpg", "DSC02392.jpg", "DSC02415.jpg", "DSC02428.jpg"]),
  "kaki-velours": photographed("kaki-velours", ["DSC02064.jpg", "DSC02073.jpg", "DSC02075.jpg", "DSC02089.jpg", "DSC02100.jpg"]),
  "leopard-creme": photographed("leopard-creme", ["DSC02288.jpg", "DSC02289.jpg", "DSC02311.jpg", "DSC02329.jpg"]),
  "prairie-lilas": photographed("prairie-lilas", ["DSC02258.jpg", "DSC02260.jpg", "DSC02263.jpg", "DSC02267.jpg"]),
  "rose-celeste": photographed("rose-celeste", ["DSC02202.jpg", "DSC02214.jpg", "DSC02224.jpg", "DSC02231.jpg", "DSC02238.jpg"]),
  "tartan-sauge": photographed("tartan-sauge", ["DSC01999.jpg", "DSC02024.jpg", "DSC02025.jpg", "DSC02039.jpg", "DSC02058.jpg"]),
  "savane-rose": photographed("savane-rose", ["DSC01699.jpg", "DSC01708.jpg", "DSC01711.jpg", "DSC01712.jpg"]),
  "coussin-raye-noir-ecru-pompons": numbered("coussin-raye-noir-ecru-pompons", 2),
  "coussin-raye-camel-pompons": numbered("coussin-raye-camel-pompons", 2),
  "coussin-losanges-jaune": numbered("coussin-losanges-jaune", 3),
  "housse-motif-carre-doux": numbered("housse-motif-carre-doux", 4),
  "housse-motif-brume": numbered("housse-motif-brume", 4),
  "housse-de-couette-motif-nuit-etoilee-bleu-reve": numbered("housse-de-couette-motif-nuit-etoilee-bleu-reve", 4),
  "housse-de-couette-motif-roses-rayures-elegantes": numbered("housse-de-couette-motif-roses-rayures-elegantes", 4),
  "coussin-rectangulaire-losanges-jaune-pompons": numbered("coussin-rectangulaire-losanges-jaune-pompons", 2),
  "housse-de-couette-motif-fleurs-ciel-doux": numbered("housse-de-couette-motif-fleurs-ciel-doux", 4),
  "housse-motif-harmonie-beige": numbered("housse-motif-harmonie-beige", 4),
  "housse-motif-azur-delicat": numbered("housse-motif-azur-delicat", 4),
  "coussin-tufte-ecru-pompons": numbered("coussin-tufte-ecru-pompons", 2),
  "housse-motif-plume": numbered("housse-motif-plume", 4),
  "housse-de-couette-motif-rayures-douces-harmonie-naturelle": numbered("housse-de-couette-motif-rayures-douces-harmonie-naturelle", 4),
  "housse-motif-reve-bleu": numbered("housse-motif-reve-bleu", 4),
  "housse-de-couette-motif-coeurs-passion-coloree": numbered("housse-de-couette-motif-coeurs-passion-coloree", 4),
  "housse-motif-tulipe-douceur-rosee": numbered("housse-motif-tulipe-douceur-rosee", 4),
  "housse-de-couette-motif-geometrie-bleu-moderne": numbered("housse-de-couette-motif-geometrie-bleu-moderne", 3),
  "housse-de-couette-motif-rosaces-elegance-classique": numbered("housse-de-couette-motif-rosaces-elegance-classique", 4),
  "housse-motif-eclat-rose": numbered("housse-motif-eclat-rose", 4),
  "housse-motif-rosee-verte-elegance": numbered("housse-motif-rosee-verte-elegance", 4),
};

for (const product of catalog) {
  const originals = completeOriginalGalleries[product.slug];
  if (originals) {
    const finishedEditorials = product.images.filter((image) => image.includes("editorial"));
    product.images = [...finishedEditorials, ...originals];
  }
}

const completedAiGalleries: Record<string, string[]> = {
  "housse-motif-rosee-verte-elegance": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-motif-rosee-verte-elegance/0${number}.webp`,
  ),
  "housse-motif-eclat-rose": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-motif-eclat-rose/0${number}.webp`,
  ),
  "housse-de-couette-motif-rosaces-elegance-classique": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-de-couette-motif-rosaces-elegance-classique/0${number}.webp`,
  ),
  "housse-de-couette-motif-geometrie-bleu-moderne": [1, 2, 3].map(
    (number) => `/editorial-products/housse-de-couette-motif-geometrie-bleu-moderne/0${number}.webp`,
  ),
  "housse-motif-tulipe-douceur-rosee": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-motif-tulipe-douceur-rosee/0${number}.webp`,
  ),
  "brume-lilas": [1, 2, 3, 4, 5].map(
    (number) => `/editorial-products/brume-lilas/0${number}.webp`,
  ),
  "feline-rosee": [1, 2, 3, 4, 5].map(
    (number) => `/editorial-products/feline-rosee/0${number}.webp`,
  ),
  "coussin-losanges-jaune": [1, 2, 3].map(
    (number) => `/editorial-products/coussin-losanges-jaune/0${number}.webp`,
  ),
  "coussin-raye-camel-pompons": [1, 2].map(
    (number) => `/editorial-products/coussin-raye-camel-pompons/0${number}.webp`,
  ),
  "coussin-raye-noir-ecru-pompons": [1, 2].map(
    (number) => `/editorial-products/coussin-raye-noir-ecru-pompons/0${number}.webp`,
  ),
  "coussin-rectangulaire-losanges-jaune-pompons": [1, 2].map(
    (number) => `/editorial-products/coussin-rectangulaire-losanges-jaune-pompons/0${number}.webp`,
  ),
  "coussin-tufte-ecru-pompons": [1, 2].map(
    (number) => `/editorial-products/coussin-tufte-ecru-pompons/0${number}.webp`,
  ),
  "housse-motif-carre-doux": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-motif-carre-doux/0${number}.webp`,
  ),
  "housse-motif-brume": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-motif-brume/0${number}.webp`,
  ),
  "housse-de-couette-motif-nuit-etoilee-bleu-reve": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-de-couette-motif-nuit-etoilee-bleu-reve/0${number}.webp`,
  ),
  "housse-de-couette-motif-roses-rayures-elegantes": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-de-couette-motif-roses-rayures-elegantes/0${number}.webp`,
  ),
  "housse-de-couette-motif-coeurs-passion-coloree": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-de-couette-motif-coeurs-passion-coloree/0${number}.webp`,
  ),
  "housse-de-couette-motif-fleurs-ciel-doux": [1, 2, 3, 4].map(
    (number) => `/editorial-products/housse-de-couette-motif-fleurs-ciel-doux/0${number}.webp`,
  ),
};

for (const product of catalog) {
  if (completedAiGalleries[product.slug]) product.images = completedAiGalleries[product.slug];
}

export const money = (value: number) =>
  `${value.toLocaleString("fr-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
