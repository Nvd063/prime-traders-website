export type ProductBrand = "rose-petal" | "tux";

export type ProductCategory =
  | "Facial Tissues"
  | "Toilet Rolls"
  | "Kitchen Towels"
  | "Napkins"
  | "Pocket Tissues"
  | "Professional Range";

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

export const productCatalog: CatalogProduct[] = [
  // =========================
  // ROSE PETAL
  // =========================

  {
    id: "rp-premium",
    name: "Premium Facial Tissues",
    brand: "rose-petal",
    category: "Facial Tissues",
    image: "/images/products/rose-petal/premium.webp",
  },
  {
    id: "rp-luxury",
    name: "Luxury Facial Tissues",
    brand: "rose-petal",
    category: "Facial Tissues",
    image: "/images/products/rose-petal/luxury.webp",
  },
  {
    id: "rp-deluxe",
    name: "Deluxe Facial Tissues",
    brand: "rose-petal",
    category: "Facial Tissues",
    image: "/images/products/rose-petal/deluxe.webp",
  },
  {
    id: "rp-multicolor",
    name: "Multicolor Tissues",
    brand: "rose-petal",
    category: "Facial Tissues",
    image: "/images/products/rose-petal/multicolor.webp",
  },
  {
    id: "rp-soft-pack",
    name: "Soft Pack Facial Tissues",
    brand: "rose-petal",
    category: "Facial Tissues",
    image: "/images/products/rose-petal/soft-pack.webp",
  },
  {
    id: "rp-maxob",
    name: "Maxob Toilet Rolls",
    brand: "rose-petal",
    category: "Toilet Rolls",
    image: "/images/products/rose-petal/maxob.webp",
  },
  {
    id: "rp-zzoop",
    name: "Zzoop Kitchen Towels",
    brand: "rose-petal",
    category: "Kitchen Towels",
    image: "/images/products/rose-petal/zzoop.webp",
  },
  {
    id: "rp-party-pack",
    name: "Party Pack Napkins",
    brand: "rose-petal",
    category: "Napkins",
    image: "/images/products/rose-petal/party-pack.webp",
  },
  {
    id: "rp-pocket-pack",
    name: "Pocket Pack Tissues",
    brand: "rose-petal",
    category: "Pocket Tissues",
    image: "/images/products/rose-petal/pocket-pack.webp",
  },
  {
    id: "rp-hand-towels",
    name: "Professional Hand Towels",
    brand: "rose-petal",
    category: "Professional Range",
    image: "/images/products/rose-petal/hand-towels.webp",
  },
  {
    id: "rp-jumbo-roll",
    name: "Professional Jumbo Rolls",
    brand: "rose-petal",
    category: "Professional Range",
    image: "/images/products/rose-petal/jumbo-roll.webp",
  },

  // =========================
  // TUX
  // =========================

  {
    id: "tux-premium",
    name: "Premium Facial Tissues",
    brand: "tux",
    category: "Facial Tissues",
    image: "/images/products/tux/premium.webp",
  },
  {
    id: "tux-popup",
    name: "Pop-Up Facial Tissues",
    brand: "tux",
    category: "Facial Tissues",
    image: "/images/products/tux/pop-up.webp",
  },
  {
    id: "tux-ultra-soft",
    name: "Ultra Soft Facial Tissues",
    brand: "tux",
    category: "Facial Tissues",
    image: "/images/products/tux/ultra-soft.webp",
  },
  {
    id: "tux-kitchen",
    name: "Kitchen Towels",
    brand: "tux",
    category: "Kitchen Towels",
    image: "/images/products/tux/kitchen-towel.webp",
  },
  {
    id: "tux-toilet",
    name: "Premium Toilet Rolls",
    brand: "tux",
    category: "Toilet Rolls",
    image: "/images/products/tux/toilet-roll.webp",
  },
];