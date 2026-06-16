import { BarChart3, PenTool, Search, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";

const steps = [
    {
        icon: UserPlus,
        number: "01",
        titleKey: "howItWorks.steps.step1.title",
        defaultTitle: "Tạo tài khoản",
        descKey: "howItWorks.steps.step1.desc",
        defaultDesc: "Đăng ký tài khoản miễn phí chỉ trong vài giây để lưu trữ toàn bộ tiến độ học tập của bạn."
    },
    {
        icon: Search,
        number: "02",
        titleKey: "howItWorks.steps.step2.title",
        defaultTitle: "Chọn đề thi",
        descKey: "howItWorks.steps.step2.desc",
        defaultDesc: "Khám phá hàng ngàn đề thi phong phú trong ngân hàng câu hỏi bám sát thực tế."
    },
    {
        icon: PenTool,
        number: "03",
        titleKey: "howItWorks.steps.step3.title",
        defaultTitle: "Làm bài thi",
        descKey: "howItWorks.steps.step3.desc",
        defaultDesc: "Trải nghiệm không gian thi thật với áp lực thời gian mô phỏng chính xác kỳ thi chính thức."
    },
    {
        icon: BarChart3,
        number: "04",
        titleKey: "howItWorks.steps.step4.title",
        defaultTitle: "Xem kết quả & Giải thích",
        descKey: "howItWorks.steps.step4.desc",
        defaultDesc: "Nhận điểm số ngay lập tức cùng với phân tích chi tiết để khắc phục điểm yếu kịp thời."
    }
];

export function HowItWorksSection() {
    const { t } = useTranslation();

    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center space-y-4 mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                        {t("howItWorks.title", "Lộ trình ôn thi hiệu quả")}
                    </h2>
                    <p className="max-w-[700px] text-lg text-muted-foreground">
                        {t("howItWorks.subtitle", "Chỉ với 4 bước đơn giản, bạn đã sẵn sàng chinh phục mọi kỳ thi.")}
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-border -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div 
                                    key={index} 
                                    className="group relative flex flex-col bg-background border border-border p-8 hover:border-primary transition-colors duration-300 rounded-none shadow-sm hover:shadow-md"
                                >
                                    <div className="flex items-start justify-between w-full mb-6">
                                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-primary text-primary-foreground">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <div className="text-4xl font-black text-primary">
                                            {step.number}
                                        </div>
                                    </div>
                                    
                                    <h3 className="mb-4 text-2xl font-bold text-foreground">
                                        {t(step.titleKey, step.defaultTitle)}
                                    </h3>
                                    
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t(step.descKey, step.defaultDesc)}
                                    </p>
                                    
                                    {/* Decorative bottom line */}
                                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary group-hover:w-full transition-all duration-300"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
