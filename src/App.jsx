import AnnouncementBar from "./components/AnnouncementBar";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Collections from "./components/Collections";
import Lookbook from "./components/Lookbook";
import Story from "./components/Story";
import Wholesale from "./components/Wholesale";
import Visit from "./components/Visit";
import Reviews from "./components/Reviews";
import FeedbackSection from "./components/FeedbackSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import DiscountPopup from "./components/DiscountPopup";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <TrustStrip />
      <Collections />
      <Lookbook />
      <Story />
      <Wholesale />
      <Visit />
      <Reviews />
      <FeedbackSection />
      <Footer />
      <FloatingWhatsApp />
      <DiscountPopup />
    </div>
  );
}
