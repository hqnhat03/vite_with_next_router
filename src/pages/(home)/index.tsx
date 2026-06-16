import { CtaSection } from "./_components/cta-section";
import { FeaturesSection } from "./_components/features-section";
import { HeroSection } from "./_components/hero-section";
import { HowItWorksSection } from "./_components/how-it-works-section";
import { TestimonialsSection } from "./_components/testimonials-section";

export default function Home() {
    return (
        <main className="flex-1 flex flex-col w-full">
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            {/* <FeaturedExamsSection /> */}
            <TestimonialsSection />
            <CtaSection />
        </main>
    )
}

