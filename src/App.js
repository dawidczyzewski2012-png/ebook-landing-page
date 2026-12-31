import "@/App.css";
import { useLenis } from "@/hooks/useLenis";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { Bento } from "@/components/landing/Bento";
import { Why } from "@/components/landing/Why";
import { Product } from "@/components/landing/Product";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

function App() {
  useLenis();
  return (
    <div className="grain min-h-screen bg-ink text-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Bento />
        <Why />
        <Product />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;
