export type PortfolioItem = { id: number; name: string; category: string; image: string };
export const customPortfolio: PortfolioItem[] = Array.from({ length: 53 }, (_, index) => {
  const id = index + 1;
  const reference = String(id).padStart(2, "0");
  return { id, name: `Custom Tissue Design ${reference}`, category: "Custom Tissue Products", image: `/images/portfolio/custom-design-${reference}.webp` };
});
