import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AwakeningSection } from "./components/AwakeningSection";
import RevelationSection from "./components/RevelationSection";
import TransformationSection from "./components/TransformationSection";
import { ProductShowcase } from "./components/ProductShowcase";
import { FounderSection } from "./components/FounderSection";
import { GuardrailsSection } from "./components/GuardrailsSection";
import PricingSection from "./components/ui/PricingSection";
import { InvitationSection } from "./components/InvitationSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden" style={{ background: '#0E0E12' }}>
      <Navigation />

      <main>
        <HeroSection />

        <div id="awakening">
          <AwakeningSection />
        </div>

        <div id="revelation">
          <RevelationSection />
        </div>

        <div id="transformation">
          <TransformationSection />
        </div>
        <PricingSection />
        <div id="showcase">
          <ProductShowcase />
        </div>

        <FounderSection />

        <GuardrailsSection />

        <div id="invitation">
          <InvitationSection />
        </div>

        <Footer />
      </main>
    </div>
  );
}