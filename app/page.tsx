
import ProductivitySection from "@/public/images/ProductivitySEction";
import ContactCTA from "@/src/components/ContactCTA";
import FAQ from "@/src/components/FAQ";
import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import IconRibbonn from "@/src/components/IconRibbonn";
import LogoTicker from "@/src/components/LogoTicker";
import PricingSection from "@/src/components/PricingSection";
import Solutions from "@/src/components/Solutions";
import ToolsInfo from "@/src/components/ToolsInfo";
import VideoSection from "@/src/components/VideoSection";

export default function Home() {
  return (
    <>
      <Hero/>
      <VideoSection/>
      <LogoTicker/>
      <PricingSection/>
      <ToolsInfo/>
      <IconRibbonn/>
      <Solutions/>
      <ProductivitySection/>
      <FAQ/>
      <ContactCTA/>
      <Footer/>
    </>
  );
}