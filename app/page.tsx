import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Statement from "@/components/sections/Statement";
import Work from "@/components/sections/Work";
import Capabilities from "@/components/sections/Capabilities";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import Comparison from "@/components/sections/Comparison";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

/**
 * Landing da Brili — composição editorial.
 *
 * O ritmo alterna densidade de propósito: hero largo → régua de clientes →
 * manifesto quase vazio → trabalhos (o miolo) → lista tipográfica → processo
 * → números → comparativo (única seção clara, pico de contraste) → chamada
 * final com muito ar.
 *
 * Âncoras: #topo, #trabalhos, #recursos, #processo, #orcamento.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Statement />
        <Work />
        <Capabilities />
        <Process />
        <Results />
        <Comparison />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
