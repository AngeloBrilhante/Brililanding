import PromoBar from "@/components/layout/PromoBar";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import LogoMarquee from "@/components/sections/LogoMarquee";
import ProductGrid from "@/components/sections/ProductGrid";
import VibeCoding from "@/components/sections/VibeCoding";
import TemplateGallery from "@/components/sections/TemplateGallery";
import FeatureTabs from "@/components/sections/FeatureTabs";
import Metrics from "@/components/sections/Metrics";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";

/**
 * Landing page single-page da Brili.
 * Ordem das seções (âncoras: #topo, #produtos, #vibe, #templates, #recursos,
 * #orcamento). Sem tabela de preços — o funil leva ao contato/orçamento.
 */
export default function Home() {
  return (
    <>
      <PromoBar />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <ProductGrid />
        <VibeCoding />
        <TemplateGallery />
        <FeatureTabs />
        <Metrics />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
