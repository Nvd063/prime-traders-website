export type PortfolioItem = {
  id: number;
  name: string;
  category: string;
  image: string;
};

export const customPortfolio: PortfolioItem[] = Array.from(
  { length: 8 },
  (_, index) => ({
    id: index + 1,
    name: `Custom Design ${String(index + 1).padStart(2, "0")}`,
    category: "Custom Tissue Packaging",
    image: `/images/portfolio/design-${index + 1}.webp`,
  })
);