import FeatureShown from "@/components/Home/FeatureShown";
import Footer from "@/components/Home/Footer";
import Hero from "@/components/Home/Hero";
import KnowledgeShowcase from "@/components/Home/KnowledgeShowcase";
import Navbar from "@/components/Home/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeatureShown />
      <KnowledgeShowcase/>
      <Footer/>
    </main>
  );
}
