import { seoConfig } from "@/data/seo";

export const nationwideCities = seoConfig.serviceAreas.filter(
  (city) => city !== "Pakistan" && city !== "Lahore",
);

export const lahoreAreas = ["Township", "Gulberg", "DHA", "Model Town", "Johar Town", "Garden Town", "Faisal Town", "Wapda Town", "Cantt", "Bahria Town"] as const;

export const supplyCategories = [
  { title: "Facial & Pocket Tissues", description: "Rose Petal and TUX facial tissues, soft packs, perfumed and pocket tissues.", href: "/products" },
  { title: "Toilet & Kitchen Rolls", description: "Toilet tissue rolls, kitchen paper towels and jumbo rolls for commercial use.", href: "/products" },
  { title: "Napkins & Hand Towels", description: "Table napkins, party packs and paper hand towels for hospitality and workplaces.", href: "/products?brand=tux" },
  { title: "Customized Tissue Boxes", description: "Personalized tissue packaging and logo-printed boxes for business branding.", href: "/custom-solutions" },
] as const;
