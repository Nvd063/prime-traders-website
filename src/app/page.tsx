import Hero from "@/components/home/Hero";
import BrandShowcase from "@/components/home/BrandShowcase";
import CustomSolutions from "@/components/home/CustomSolutions";
import Industries from "@/components/home/Industries";
import Clients from "@/components/home/Clients";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandShowcase />
      <CustomSolutions />
      <Industries />
      <Clients />
      <WhyChooseUs />
    </main>
  );
}