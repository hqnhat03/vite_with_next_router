import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export function CtaSection() {
    const { t } = useTranslation();

    return (
        <section className="relative w-full py-20 lg:py-32 bg-background">
            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="max-w-[800px] mx-auto text-center space-y-8">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.2]">
                        {t("cta.title", "Ready to Start Your Journey?")}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[600px] mx-auto">
                        {t("cta.subtitle", "Join thousands of successful students today. Create a free account and take your first mock test.")}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                        <Button size="lg" className="w-full sm:w-auto rounded-none px-8 h-14 text-base font-medium shadow-lg hover:shadow-primary/25 transition-all duration-300" asChild>
                            <Link to="/login">
                                {t("cta.primaryButton", "Get Started Now")}
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-none px-8 h-14 text-base font-medium border-primary/20 bg-background/50 backdrop-blur-sm hover:bg-primary/10 transition-all duration-300" asChild>
                            <Link to="/mock-tests">
                                {t("cta.secondaryButton", "Explore Exams")}
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
