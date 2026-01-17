import CTASection from "@/componenets/sections/CTASection";
import Features from "@/componenets/sections/Features";
import Hero from "@/componenets/sections/hero";
import HowItWorks from "@/componenets/sections/HowItWorks";
import ProductsShowcase from "@/componenets/sections/ProductsShowcase";
import Stats from "@/componenets/sections/Stats";
import Testimonials from "@/componenets/sections/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <ProductsShowcase />
      <HowItWorks />
      <Testimonials />
      <Stats />
      <CTASection />
    </main>
  );
}
