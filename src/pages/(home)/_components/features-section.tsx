import { BookOpen, CheckCircle, LineChart, MonitorSmartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

const features = [
    {
        icon: BookOpen,
        titleKey: "features.bank.title",
        defaultTitle: "Ngân hàng đề thi đa dạng",
        descKey: "features.bank.desc",
        defaultDesc: "Hàng ngàn đề thi được cập nhật liên tục, bám sát cấu trúc đề thi thực tế của các kỳ thi lớn."
    },
    {
        icon: MonitorSmartphone,
        titleKey: "features.interface.title",
        defaultTitle: "Trải nghiệm thi như thật",
        descKey: "features.interface.desc",
        defaultDesc: "Giao diện và thời gian làm bài mô phỏng 100% môi trường thi thực tế, giúp bạn làm quen áp lực phòng thi."
    },
    {
        icon: CheckCircle,
        titleKey: "features.grading.title",
        defaultTitle: "Chấm điểm & Giải thích ngay",
        descKey: "features.grading.desc",
        defaultDesc: "Biết điểm ngay sau khi nộp bài kèm theo giải thích chi tiết từng câu hỏi giúp rút kinh nghiệm nhanh chóng."
    },
    {
        icon: LineChart,
        titleKey: "features.analytics.title",
        defaultTitle: "Báo cáo kết quả chi tiết",
        descKey: "features.analytics.desc",
        defaultDesc: "Thống kê điểm số, thời gian làm bài và theo dõi tiến độ học tập của bạn qua từng bài thi một cách trực quan."
    }
];

export function FeaturesSection() {
    const { t } = useTranslation();

    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center space-y-4 mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                        {t("features.title", "Tại sao chọn hệ thống của chúng tôi?")}
                    </h2>
                    <p className="max-w-[700px] text-lg text-muted-foreground">
                        {t("features.subtitle", "Nền tảng được thiết kế chuyên biệt để giúp bạn tối ưu hóa thời gian ôn tập và đạt điểm số cao nhất.")}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div 
                                key={index} 
                                className="group relative flex flex-col items-start p-6 rounded-none border border-border bg-card hover:bg-accent/10 transition-colors duration-300"
                            >
                                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-none bg-primary/10 text-primary ring-1 ring-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-foreground">
                                    {t(feature.titleKey, feature.defaultTitle)}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {t(feature.descKey, feature.defaultDesc)}
                                </p>
                                
                                {/* Decorative corner accent */}
                                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-primary transition-colors duration-300"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
