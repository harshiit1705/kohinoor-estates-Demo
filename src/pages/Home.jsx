import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PropertySearch from "../components/PropertySearch";
import FeaturedProperties from "../components/FeaturedProperties";
import HowAIWorks from "../components/HowAIWorks";
import AIFeatures from "../components/AIFeatures";
import AISpotlight from "../components/AISpotlight";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutCompany from "../components/AboutCompany";
import Agents from "../components/Agents";
import CaseStudies from "../components/CaseStudies";
import Testimonials from "../components/Testimonials";
import ListProperty from "../components/ListProperty";
import CTASection from "../components/CTASection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import BackToTop from "../components/BackToTop";
import AIConcierge from "../components/AIConcierge";

// This is the existing homepage, unchanged — moved into its own route
// component so the site can carry additional pages (property details,
// sell/rent, admin) without touching a single line of the homepage itself.
export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <PropertySearch />
        <FeaturedProperties />
        <HowAIWorks />
        <AIFeatures />
        <AISpotlight />
        <WhyChooseUs />
        <AboutCompany />
        <Agents />
        <CaseStudies />
        <Testimonials />
        <ListProperty />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <AIConcierge />
    </div>
  );
}
