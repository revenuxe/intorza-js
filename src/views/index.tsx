import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StudioExperience from "@/components/StudioExperience";
import ProCTA from "@/components/ProCTA";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ProductResources from "@/components/ProductResources";

export default function Index() {
  return <div className="studio-home min-h-screen bg-background">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-4">Skip to main content</a>
    <Header/>
    <main id="main-content">
      <HeroSection/>
      <StudioExperience/>
      <ProCTA/>
      <ProductResources/>
      <FAQSection/>
      <CTASection/>
    </main>
    <Footer/>
  </div>;
}
