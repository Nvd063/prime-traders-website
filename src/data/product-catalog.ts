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
  name: string;
  brand: ProductBrand;
  category: ProductCategory;
  image: string;
}

export const productBrands = [
  { id: "all", name: "All Products" },
  { id: "rose-petal", name: "Rose Petal" },
  { id: "tux", name: "TUX" },
] as const;

export const brandCategories: Record<ProductBrand, ProductCategory[]> = {
  "rose-petal": ["Home", "Toilet", "Kitchen", "Party Essentials", "On The Go"],
  tux: ["Facial Tissues", "Kitchen", "Napkins", "Toilet"],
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

function createProduct(
  brand: ProductBrand,
  category: ProductCategory,
  name: string,
  slug: string,
): CatalogProduct {
  return {
    id: `${brand}-${slug}`,
    name,
    brand,
    category,
    image: `/images/products/${brand}/${categoryFolders[category]}/${slug}.webp`,
  };
}

export const productCatalog: CatalogProduct[] = [
  // ROSE PETAL — HOME

  createProduct("rose-petal", "Home", "Deluxe", "deluxe"),
  createProduct("rose-petal", "Home", "Essentials", "essentials"),
  createProduct("rose-petal", "Home", "Perfumed", "perfumed"),
  createProduct(
    "rose-petal",
    "Home",
    "Soft Pack Perfumed",
    "soft-pack-perfumed",
  ),
  createProduct("rose-petal", "Home", "Soft Pack Regular", "soft-pack-regular"),
  createProduct("rose-petal", "Home", "Luxury", "luxury"),
  createProduct("rose-petal", "Home", "Multicolor", "multicolor"),
  createProduct("rose-petal", "Home", "Pop-up", "pop-up"),

  // ROSE PETAL — TOILET

  createProduct("rose-petal", "Toilet", "Maxob 8 + 2", "maxob-8-2"),
  createProduct("rose-petal", "Toilet", "Maxob 3 + 1", "maxob-3-1"),
  createProduct("rose-petal", "Toilet", "Maxob", "maxob"),

  // ROSE PETAL — KITCHEN

  createProduct("rose-petal", "Kitchen", "Zzoop Maxi Roll", "zzoop-maxi-roll"),
  createProduct("rose-petal", "Kitchen", "Zzoop Twin Roll", "zzoop-twin-roll"),
  createProduct(
    "rose-petal",
    "Kitchen",
    "Zzoop Single Roll",
    "zzoop-single-roll",
  ),

  // ROSE PETAL — PARTY ESSENTIALS

  createProduct(
    "rose-petal",
    "Party Essentials",
    "Party Pack Multipurpose",
    "party-pack-multipurpose",
  ),
  createProduct("rose-petal", "Party Essentials", "Party Pack", "party-pack"),

  // ROSE PETAL — ON THE GO

  createProduct(
    "rose-petal",
    "On The Go",
    "Pocket Pack Blue",
    "pocket-pack-blue",
  ),
  createProduct(
    "rose-petal",
    "On The Go",
    "Pocket Pack Purple",
    "pocket-pack-purple",
  ),

  // TUX — FACIAL TISSUES

  createProduct(
    "tux",
    "Facial Tissues",
    "Popup Tissue 150 Pulls",
    "popup-150-pulls",
  ),
  createProduct(
    "tux",
    "Facial Tissues",
    "Mini Popup Tissue 75 Pulls",
    "mini-popup-75-pulls",
  ),
  createProduct(
    "tux",
    "Facial Tissues",
    "Grande Tissue 100 Pulls",
    "grande-100-pulls",
  ),
  createProduct(
    "tux",
    "Facial Tissues",
    "Orchid 150 Pulls",
    "orchid-150-pulls",
  ),
  createProduct(
    "tux",
    "Facial Tissues",
    "Royal Tissue 200 Pulls",
    "royal-200-pulls",
  ),
  createProduct("tux", "Facial Tissues", "Pocket Tissues", "pocket-tissues"),
  createProduct(
    "tux",
    "Facial Tissues",
    "Softpack Regular",
    "softpack-regular",
  ),
  createProduct(
    "tux",
    "Facial Tissues",
    "Softpack Perfumed",
    "softpack-perfumed",
  ),

  // TUX — KITCHEN

  createProduct("tux", "Kitchen", "Kitchen Towel 1R", "kitchen-towel-1r"),
  createProduct("tux", "Kitchen", "Jumbo Roll", "jumbo-roll"),
  createProduct("tux", "Kitchen", "Kitchen Roll 2R", "kitchen-roll-2r"),

  // TUX — NAPKINS

  createProduct("tux", "Napkins", "Dawat Party Pack", "dawat-party-pack"),
  createProduct("tux", "Napkins", "Table Napkin", "table-napkin"),
  createProduct("tux", "Napkins", "Hand Towel", "hand-towel"),

  // TUX — TOILET

  createProduct("tux", "Toilet", "Toilet Roll 1R", "toilet-roll-1r"),
  createProduct("tux", "Toilet", "Toilet Roll 2R", "toilet-roll-2r"),
  createProduct(
    "tux",
    "Toilet",
    "Toilet Roll 8+2 Value Pack",
    "toilet-roll-8-2",
  ),
];
