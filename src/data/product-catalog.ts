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
  seoName?: string;
}

export const productBrands = [
  { id: "all", name: "All Products" },
  { id: "rose-petal", name: "Rose Petal" },
  { id: "tux", name: "TUX" },
] as const;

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

export const categoryLabels: Record<ProductCategory, string> = {
  Home: "Facial Tissues",
  "Facial Tissues": "Facial Tissues",
  Toilet: "Toilet Rolls",
  Kitchen: "Kitchen Rolls",
  "Party Essentials": "Party Essentials",
  "On The Go": "Pocket Tissues",
  Napkins: "Napkins & Hand Towels",
};

export const categoryDescriptions: Record<ProductCategory, string> = {
  Home: "Wholesale facial tissue boxes for homes, offices, hotels and commercial spaces.",
  "Facial Tissues": "Wholesale facial tissue boxes and soft packs for businesses and everyday use.",
  Toilet: "Bulk toilet tissue rolls for washrooms, hotels and commercial facilities.",
  Kitchen: "Kitchen paper rolls and towels for restaurants, cafés and food preparation areas.",
  "Party Essentials": "Party tissue packs for catering, dining tables and events.",
  "On The Go": "Pocket tissue packs for travel, personal use and retail distribution.",
  Napkins: "Paper napkins and hand towels for dining areas and commercial washrooms.",
};

export function getBrandName(brand: ProductBrand) {
  return brand === "rose-petal" ? "Rose Petal" : "TUX";
}

// Keep legacy category/URL/image conventions so existing assets and links work.
function createProduct(
  brand: ProductBrand,
  category: ProductCategory,
  name: string,
  slug: string,
  seoName: string,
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
    seoName,
    description,
  };
}

// Current client-confirmed catalogue: 8 Rose Petal + 6 TUX products.
// Add or remove entries here when the inventory changes.
export const productCatalog: CatalogProduct[] = [
  // ===== Rose Petal =====
  createProduct(
    "rose-petal", "Home", "Luxury", "luxury",
    "Luxury Facial Tissues",
    "Rose Petal Luxury facial tissue boxes for hotel guest rooms, reception desks and offices. Ask for wholesale pricing and business supply.",
  ),
  createProduct(
    "rose-petal", "Home", "Multicolor", "multicolor",
    "Multicolor Facial Tissues",
    "Rose Petal Multicolor facial tissue boxes with colourful packaging for homes, offices, retail outlets and hospitality businesses.",
  ),
  createProduct(
    "rose-petal", "Home", "Pop-up", "pop-up",
    "Pop-up Facial Tissues",
    "Rose Petal Pop-up facial tissues in a dispensing box for desks, reception areas, offices and commercial guest facilities.",
  ),
  createProduct(
    "rose-petal", "Kitchen", "Zzoop Single Roll", "zzoop-single-roll",
    "Zzoop Single Kitchen Roll",
    "Rose Petal Zzoop Single kitchen paper roll for food preparation counters, cafés, restaurant kitchens and everyday cleanup.",
  ),
  createProduct(
    "rose-petal", "Party Essentials", "Party Pack Multipurpose", "party-pack-multipurpose",
    "Multipurpose Party Pack Tissues",
    "Rose Petal Multipurpose Party Pack tissues for catering services, events, restaurants and dining-table tissue supply.",
  ),
  createProduct(
    "rose-petal", "Party Essentials", "Party Pack", "party-pack",
    "Party Pack Tissues",
    "Rose Petal Party Pack tissues for celebrations, dining areas, event venues and food service businesses looking for bulk supply.",
  ),
  createProduct(
    "rose-petal", "Toilet", "Maxob", "maxob",
    "Maxob Toilet Rolls",
    "Rose Petal Maxob toilet tissue rolls for business washrooms, hospitality facilities, offices and residential use.",
  ),
  createProduct(
    "rose-petal", "Toilet", "Maxob 8 + 2", "maxob-8-2",
    "Maxob 8 + 2 Toilet Roll Pack",
    "Rose Petal Maxob 8 + 2 toilet roll pack for bulk washroom supplies, hotels, commercial buildings and retail businesses.",
  ),

  // ===== TUX =====
  createProduct(
    "tux", "Facial Tissues", "Popup Tissue 150 Pulls", "popup-150-pulls",
    "Pop-up Facial Tissue 150 Pulls",
    "TUX Pop-up 150-pull facial tissue box for workplaces, restaurants, hospitality spaces and regular business tissue supply.",
  ),
  createProduct(
    "tux", "Kitchen", "Kitchen Towel 1R", "kitchen-towel-1r",
    "Kitchen Paper Towel 1R",
    "TUX Kitchen Towel single roll for restaurant kitchens, food preparation stations, household use and commercial paper towel supply.",
  ),
  createProduct(
    "tux", "Kitchen", "Jumbo Roll", "jumbo-roll",
    "Jumbo Kitchen Paper Roll",
    "TUX Jumbo kitchen paper roll for busy kitchens, cafés, food service counters and routine cleaning. Request a bulk supply quote.",
  ),
  createProduct(
    "tux", "Facial Tissues", "Softpack Regular", "softpack-regular",
    "Softpack Regular Facial Tissues",
    "TUX Softpack Regular facial tissues in flexible packaging for offices, homes, hospitality businesses and retail distribution.",
  ),
  createProduct(
    "tux", "Napkins", "Dawat Party Pack", "dawat-party-pack",
    "Dawat Party Pack Napkins",
    "TUX Dawat Party Pack paper napkins for restaurant tables, catering services, banquets, cafés and events.",
  ),
  createProduct(
    "tux", "Napkins", "Hand Towel", "hand-towel",
    "Paper Hand Towels",
    "TUX paper hand towels for offices, hotel washrooms, restaurants and commercial facilities requiring regular hygiene supplies.",
  ),
];

// Derived from stock rather than hardcoded to avoid empty tabs in future.
export const brandCategories: Record<ProductBrand, ProductCategory[]> = {
  "rose-petal": Array.from(new Set(productCatalog.filter(p => p.brand === "rose-petal").map(p => p.category))),
  tux: Array.from(new Set(productCatalog.filter(p => p.brand === "tux").map(p => p.category))),
};

// Rose Petal's historical "Home" category is also facial tissues.
export function getCategoryGroup(category: ProductCategory): ProductCategory {
  return category === "Home" ? "Facial Tissues" : category;
}

export function getProductBySlug(slug: string) {
  return productCatalog.find(product => product.slug === slug);
}

export function getProductPath(product: CatalogProduct) {
  return `/products/${product.slug}`;
}

export function getProductTitle(product: CatalogProduct) {
  return `${getBrandName(product.brand)} ${product.seoName ?? product.name}`;
}

export function getRelatedProducts(product: CatalogProduct, limit = 4) {
  const group = getCategoryGroup(product.category);
  const candidates = productCatalog.filter(item => item.id !== product.id);

  return candidates
    .sort((a, b) => {
      const score = (item: CatalogProduct) =>
        (getCategoryGroup(item.category) === group ? 2 : 0) +
        (item.brand === product.brand ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export function getProductInquiryUrl(product: CatalogProduct) {
  const message = [
    "Assalam-o-Alaikum Prime Traders,",
    "",
    "I am interested in the following product:",
    "",
    `Brand: ${getBrandName(product.brand)}`,
    `Product: ${product.name}`,
    `Category: ${categoryLabels[product.category]}`,
    "",
    "Please share wholesale pricing, available quantities and delivery arrangements.",
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/923235052515?text=${encodeURIComponent(message)}`;
}

// Search-intent phrases for metadata and relevant content.
// These are not measured search-volume rankings.
export const catalogKeywords = [
  "tissue paper supplier Lahore",
  "tissue paper distributor Lahore",
  "wholesale tissue paper Pakistan",
  "tissue supplier Pakistan",
  "bulk tissue supply",
  "tissue paper wholesale Lahore",
  "Rose Petal tissue supplier",
  "TUX tissue distributor",
  "facial tissue supplier",
  "toilet roll wholesale",
  "kitchen paper towel supplier",
  "paper napkin supplier",
  "commercial hand towels",
  "restaurant and hotel tissue supplier",
] as const;

const categorySearchTerms: Record<ProductCategory, string[]> = {
  Home: ["facial tissue supplier", "tissue box wholesale"],
  "Facial Tissues": ["facial tissue supplier", "facial tissues wholesale"],
  Toilet: ["toilet roll wholesale", "toilet paper supplier"],
  Kitchen: ["kitchen paper towel supplier", "kitchen roll wholesale"],
  "Party Essentials": ["party tissues wholesale", "catering tissue supplier"],
  "On The Go": ["pocket tissue wholesale", "retail tissue supplier"],
  Napkins: ["paper napkin supplier", "commercial paper hand towels"],
};

export function getProductSeoKeywords(product: CatalogProduct) {
  return [
    getProductTitle(product),
    `${getBrandName(product.brand)} tissue supplier Lahore`,
    ...categorySearchTerms[product.category],
    "bulk tissue supply Pakistan",
  ];
}
