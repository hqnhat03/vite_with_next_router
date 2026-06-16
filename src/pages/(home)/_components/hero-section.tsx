import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export function HeroSection() {
    const { t } = useTranslation();

    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20 pb-16 md:pt-32 md:pb-24">
            {/* Background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] mix-blend-multiply dark:mix-blend-lighten" />
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-400/20 blur-[120px] mix-blend-multiply dark:mix-blend-lighten" />
                <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[40%] rounded-full bg-purple-400/20 blur-[120px] mix-blend-multiply dark:mix-blend-lighten" />
                
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    
                    {/* Left content area */}
                    <div className="flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="space-y-4">
                            <div className="inline-flex items-center rounded-none border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary backdrop-blur-sm shadow-sm transition-colors hover:bg-primary/10">
                                <span className="flex h-2 w-2 rounded-none bg-primary mr-2 animate-pulse"></span>
                                Mùa thi 2026 đã sẵn sàng
                            </div>
                            
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                                {t("hero.title", "Master Your Exams with Confidence")}
                            </h1>
                            
                            <p className="max-w-[600px] text-lg sm:text-xl text-muted-foreground leading-relaxed">
                                {t("hero.subtitle", "Join thousands of students achieving their dream scores on the leading online mock test platform.")}
                            </p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="rounded-none px-8 h-12 text-base font-medium shadow-lg hover:shadow-primary/25 transition-all duration-300" asChild>
                                <Link to="/mock-tests">
                                    {t("hero.startMockTest", "Start Mock Test")}
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                        
                        <div className="flex items-center gap-6 pt-4 text-sm font-medium text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-primary" />
                                <span>Miễn phí đăng ký</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-primary" />
                                <span>Cập nhật liên tục</span>
                            </div>
                        </div>
                    </div>

                    {/* Right visual area */}
                    <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none animate-in fade-in slide-in-from-right-8 duration-1000 delay-200 fill-mode-both">
                        <div className="relative rounded-none border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl dark:bg-black/20">
                            {/* Main image placeholder / UI mockup */}
                            <div className="relative aspect-video sm:aspect-square lg:aspect-[4/3] overflow-hidden rounded-none bg-gradient-to-br from-primary/10 via-background to-muted/50 border border-muted flex items-center justify-center">
                                <img 
                                    src="/assets/hero-section.jpg" 
                                    alt="Students studying online" 
                                    className="absolute inset-0 block h-full w-full object-cover opacity-90 dark:opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                                
                                {/* Center graphic */}
                                {/* <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
                                    <div className="rounded-none bg-primary/20 p-4 backdrop-blur-md ring-1 ring-primary/30">
                                        <GraduationCap className="h-12 w-12 text-primary" />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold text-foreground drop-shadow-md">A+ Guaranteed</h3>
                                        <p className="text-muted-foreground font-medium">Smart Learning System</p>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
