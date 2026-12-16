export type ProductBrand = "rose-petal" | "tux";

export type ProductCategory =
  | "Home"
  | "Facial Tissues"
  | "Toilet"
  | "Kitchen"
  | "Party Essentials"
  | "On The Go"
  | "Napkins";

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  brand: ProductBrand;
  category: ProductCategory;
  image: string;
  description: string;
}

export const productBrands = [
  { id: "all", name: "All Products" },
  { id: "rose-petal", name: "Rose Petal" },
  { id: "tux", name: "TUX" },
] as const;

export const brandCategories: Record<
  ProductBrand,
  ProductCategory[]
> = {
  "rose-petal": [
    "Home",
    "Toilet",
    "Kitchen",
    "Party Essentials",
    "On The Go",
  ],

  tux: [
    "Facial Tissues",
    "Kitchen",
    "Napkins",
    "Toilet",
  ],
};

const categoryFolders: Record<ProductCategory, string> = {
  Home: "home",
  "Facial Tissues": "facial-tissues",
  Toilet: "toilet",
  Kitchen: "kitchen",
  "Party Essentials": "party-essentials",
  "On The Go": "on-the-go",
  Napkins: "napkins",
};

const imageFileNames: Record<string, string> = {
  "maxob-8-2": "maxob-8-plus-2",
  "maxob-3-1": "maxob-3-plus-1",
  "popup-150-pulls": "pop-up-150-pulls",
  "mini-popup-75-pulls": "mini-pop-up-75-pulls",
  "toilet-roll-8-2": "toilet-roll-8-plus-2",
};

export function getBrandName(brand: ProductBrand) {
  return brand === "rose-petal" ? "Rose Petal" : "TUX";
}

function createProduct(
  brand: ProductBrand,
  category: ProductCategory,
  name: string,
  slug: string,
  description: string,
): CatalogProduct {
  const id = `${brand}-${slug}`;
  const imageName = imageFileNames[slug] ?? slug;

  return {
    id,
    slug: id,
    name,
    brand,
    category,

    image: `/images/products/${brand}/${categoryFolders[category]}/${imageName}.webp`,

    description,
  };
}

export const productCatalog: CatalogProduct[] = [
  // ROSE PETAL — HOME

  createProduct(
    "rose-petal",
    "Home",
    "Deluxe",
    "deluxe",
    "Rose Petal Deluxe facial tissues for everyday use in homes, offices, hotels and commercial environments.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Essentials",
    "essentials",
    "Rose Petal Essentials tissues for routine household and workplace tissue requirements.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Perfumed",
    "perfumed",
    "Rose Petal Perfumed tissues for businesses and customers looking for scented facial tissue products.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Soft Pack Perfumed",
    "soft-pack-perfumed",
    "Rose Petal perfumed tissues in soft-pack packaging for everyday personal and commercial use.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Soft Pack Regular",
    "soft-pack-regular",
    "Rose Petal regular soft-pack tissues for household, office and hospitality tissue requirements.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Luxury",
    "luxury",
    "Rose Petal Luxury facial tissues for reception areas, guest rooms, offices and everyday use.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Multicolor",
    "multicolor",
    "Rose Petal Multicolor tissues for businesses and customers seeking decorative tissue packaging.",
  ),

  createProduct(
    "rose-petal",
    "Home",
    "Pop-up",
    "pop-up",
    "Rose Petal Pop-up facial tissues for convenient dispensing in offices, homes and commercial spaces.",
  ),

  // ROSE PETAL — TOILET

  createProduct(
    "rose-petal",
    "Toilet",
    "Maxob 8 + 2",
    "maxob-8-2",
    "Rose Petal Maxob 8 + 2 toilet roll pack for commercial washrooms, hospitality businesses and household supply.",
  ),

  createProduct(
    "rose-petal",
    "Toilet",
    "Maxob 3 + 1",
    "maxob-3-1",
    "Rose Petal Maxob 3 + 1 toilet roll pack for everyday washroom tissue requirements.",
  ),

  createProduct(
    "rose-petal",
    "Toilet",
    "Maxob",
    "maxob",
    "Rose Petal Maxob toilet tissue rolls for residential and commercial washrooms.",
  ),

  // ROSE PETAL — KITCHEN

  createProduct(
    "rose-petal",
    "Kitchen",
    "Zzoop Maxi Roll",
    "zzoop-maxi-roll",
    "Rose Petal Zzoop Maxi kitchen paper roll for food preparation areas, kitchens and routine cleaning.",
  ),

  createProduct(
    "rose-petal",
    "Kitchen",
    "Zzoop Twin Roll",
    "zzoop-twin-roll",
    "Rose Petal Zzoop Twin kitchen roll pack for household kitchens and food service businesses.",
  ),

  createProduct(
    "rose-petal",
    "Kitchen",
    "Zzoop Single Roll",
    "zzoop-single-roll",
    "Rose Petal Zzoop Single kitchen paper roll for everyday kitchen tissue requirements.",
  ),

  // ROSE PETAL — PARTY ESSENTIALS

  createProduct(
    "rose-petal",
    "Party Essentials",
    "Party Pack Multipurpose",
    "party-pack-multipurpose",
    "Rose Petal multipurpose party tissues for events, catering services, gatherings and food service businesses.",
  ),

  createProduct(
    "rose-petal",
    "Party Essentials",
    "Party Pack",
    "party-pack",
    "Rose Petal Party Pack tissues for dining tables, celebrations, restaurants and catering requirements.",
  ),

  // ROSE PETAL — ON THE GO

  createProduct(
    "rose-petal",
    "On The Go",
    "Pocket Pack Blue",
    "pocket-pack-blue",
    "Rose Petal blue pocket-pack tissues for travel, personal use and retail distribution.",
  ),

  createProduct(
    "rose-petal",
    "On The Go",
    "Pocket Pack Purple",
    "pocket-pack-purple",
    "Rose Petal purple pocket-pack tissues for everyday personal use, travel and retail supply.",
  ),

  // TUX — FACIAL TISSUES

  createProduct(
    "tux",
    "Facial Tissues",
    "Popup Tissue 150 Pulls",
    "popup-150-pulls",
    "TUX Pop-up 150-pull facial tissues for offices, restaurants, hospitality businesses and everyday use.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Mini Popup Tissue 75 Pulls",
    "mini-popup-75-pulls",
    "TUX Mini Pop-up 75-pull tissues for compact spaces, desks and everyday facial tissue requirements.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Grande Tissue 100 Pulls",
    "grande-100-pulls",
    "TUX Grande 100-pull facial tissues for households, offices and commercial environments.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Orchid 150 Pulls",
    "orchid-150-pulls",
    "TUX Orchid 150-pull facial tissues for reception areas, guest rooms and workplace use.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Royal Tissue 200 Pulls",
    "royal-200-pulls",
    "TUX Royal 200-pull facial tissues for businesses requiring regular facial tissue supply.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Pocket Tissues",
    "pocket-tissues",
    "TUX pocket tissues for personal use, travel, retail outlets and commercial distribution.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Softpack Regular",
    "softpack-regular",
    "TUX regular soft-pack facial tissues for everyday household and business requirements.",
  ),

  createProduct(
    "tux",
    "Facial Tissues",
    "Softpack Perfumed",
    "softpack-perfumed",
    "TUX perfumed soft-pack tissues for customers seeking scented facial tissue products.",
  ),

  // TUX — KITCHEN

  createProduct(
    "tux",
    "Kitchen",
    "Kitchen Towel 1R",
    "kitchen-towel-1r",
    "TUX single-roll kitchen paper towels for food preparation areas and routine kitchen cleaning.",
  ),

  createProduct(
    "tux",
    "Kitchen",
    "Jumbo Roll",
    "jumbo-roll",
    "TUX Jumbo kitchen paper roll for commercial kitchens, restaurants and food service requirements.",
  ),

  createProduct(
    "tux",
    "Kitchen",
    "Kitchen Roll 2R",
    "kitchen-roll-2r",
    "TUX two-roll kitchen tissue pack for households, cafés and commercial kitchens.",
  ),

  // TUX — NAPKINS

  createProduct(
    "tux",
    "Napkins",
    "Dawat Party Pack",
    "dawat-party-pack",
    "TUX Dawat Party Pack napkins for restaurants, catering businesses, events and dining occasions.",
  ),

  createProduct(
    "tux",
    "Napkins",
    "Table Napkin",
    "table-napkin",
    "TUX table napkins for restaurants, cafés, hotels, catering services and dining tables.",
  ),

  createProduct(
    "tux",
    "Napkins",
    "Hand Towel",
    "hand-towel",
    "TUX paper hand towels for commercial washrooms, offices and hospitality environments.",
  ),

  // TUX — TOILET

  createProduct(
    "tux",
    "Toilet",
    "Toilet Roll 1R",
    "toilet-roll-1r",
    "TUX single toilet tissue roll for residential and commercial washroom requirements.",
  ),

  createProduct(
    "tux",
    "Toilet",
    "Toilet Roll 2R",
    "toilet-roll-2r",
    "TUX two-roll toilet tissue pack for households, offices and commercial facilities.",
  ),

  createProduct(
    "tux",
    "Toilet",
    "Toilet Roll 8+2 Value Pack",
    "toilet-roll-8-2",
    "TUX 8+2 toilet roll value pack for bulk washroom tissue requirements and business supply.",
  ),
];

/* ========================================
   PRODUCT SEO UTILITIES
======================================== */

export function getProductBySlug(slug: string) {
  return productCatalog.find(
    (product) => product.slug === slug,
  );
}

export function getProductPath(product: CatalogProduct) {
  return `/products/${product.slug}`;
}

export function getProductTitle(product: CatalogProduct) {
  return `${getBrandName(product.brand)} ${product.name}`;
}

export function getRelatedProducts(
  product: CatalogProduct,
  limit = 4,
) {
  const candidates = productCatalog.filter(
    (item) => item.id !== product.id,
  );

  return [
    ...candidates.filter(
      (item) =>
        item.brand === product.brand &&
        item.category === product.category,
    ),

    ...candidates.filter(
      (item) =>
        item.brand === product.brand &&
        item.category !== product.category,
    ),
  ].slice(0, limit);
}

export function getProductInquiryUrl(
  product: CatalogProduct,
) {
  const message = [
    "Assalam-o-Alaikum Prime Traders,",
    "",
    "I am interested in the following product:",
    "",
    `Brand: ${getBrandName(product.brand)}`,
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    "",
    "Please share wholesale pricing, availability and order details.",
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/923235052515?text=${encodeURIComponent(message)}`;
}
export const categoryLabels: Record<ProductCategory, string> = {
  Home: "Home / Facial Tissues", "Facial Tissues": "Facial Tissues", Toilet: "Toilet Rolls", Kitchen: "Kitchen Rolls", "Party Essentials": "Party Essentials", "On The Go": "Pocket Tissues", Napkins: "Napkins & Hand Towels",
};
export const categoryDescriptions: Record<ProductCategory, string> = {
  Home: "Facial tissue boxes and soft packs for offices, hospitality and everyday business use.",
  "Facial Tissues": "Wholesale facial tissues for workplaces, hotels and commercial facilities.",
  Toilet: "Bulk toilet paper rolls for commercial washrooms and hospitality businesses.",
  Kitchen: "Kitchen paper rolls and towels for restaurants, cafés and food service businesses.",
  "Party Essentials": "Tissue packs for catering, dining and events.",
  "On The Go": "Pocket tissue packs for retail distribution and travel requirements.",
  Napkins: "Paper napkins and hand towels for dining areas and commercial washrooms.",
};
