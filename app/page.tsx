import GlassHeader from "@/components/layout/GlassHeader";
import Hero from "@/components/sections/Hero";
import AvailabilityWidget from "@/components/sections/AvailabilityWidget";
import TrustRibbon from "@/components/sections/TrustRibbon";
import OurStory from "@/components/sections/OurStory";
import SpacesShowcase from "@/components/sections/SpacesShowcase";
import OccasionTabs from "@/components/sections/OccasionTabs";
import MarqueeRibbon from "@/components/sections/MarqueeRibbon";
import AmenityGrid from "@/components/sections/AmenityGrid";
import DiningTeaser from "@/components/sections/DiningTeaser";
import GalleryMasonry from "@/components/sections/GalleryMasonry";
import Testimonials from "@/components/sections/Testimonials";
import FaqAccordion from "@/components/sections/FaqAccordion";
import LocationContact from "@/components/sections/LocationContact";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/shared/BackToTop";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <GlassHeader />
      <main>
        <Hero />
        <TrustRibbon />
        <OurStory />
        <SpacesShowcase />
        <OccasionTabs />
        <MarqueeRibbon />
        <AmenityGrid />
        <DiningTeaser />
        <GalleryMasonry />
        <Testimonials />
        <FaqAccordion />
        <LocationContact />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </SmoothScrollProvider>
  );
}
