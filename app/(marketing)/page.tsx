import HeroSection from "@/components/layout/HeroSection";
import FeatureSection from "@/components/layout/FeatureSection";
import FaqSection from "@/components/layout/FaqSection";
import StepSection from "@/components/layout/StepSection";
// console.log({ HeroSection, FeatureSection });
console.log({ HeroSection, FeatureSection, FaqSection });
export default function Page() {
  return (
    <main className="bg-white">
      <HeroSection />
        <StepSection />
      <div className="px-30">
        <FeatureSection id="fitur" />
        <FaqSection id="faq" />
      </div>
    </main>
  );
}
