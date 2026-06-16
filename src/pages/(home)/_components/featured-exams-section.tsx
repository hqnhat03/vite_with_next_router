import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Clock, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

const exams = [
    {
        id: "jlpt-n2",
        title: "JLPT N2 Mock Test 2024",
        category: "Tiếng Nhật",
        categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 ring-blue-500/20",
        questions: 105,
        minutes: 105,
        takers: "12.5K",
    },
    {
        id: "toeic-800",
        title: "TOEIC Reading & Listening 800+",
        category: "Tiếng Anh",
        categoryColor: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 ring-red-500/20",
        questions: 200,
        minutes: 120,
        takers: "45K",
    },
    {
        id: "thpt-toan",
        title: "Đề thi thử THPT Quốc gia môn Toán",
        category: "Toán học",
        categoryColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 ring-emerald-500/20",
        questions: 50,
        minutes: 90,
        takers: "32K",
    }
];

export function FeaturedExamsSection() {
    const { t } = useTranslation();

    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="max-w-2xl space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                            {t("featuredExams.title", "Kỳ thi nổi bật")}
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            {t("featuredExams.subtitle", "Thử sức với các bộ đề thi sát thực tế được cập nhật mới nhất.")}
                        </p>
                    </div>
                    <Button variant="outline" className="rounded-none border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 group">
                        {t("featuredExams.viewAll", "Xem tất cả")}
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {exams.map((exam) => (
                        <div 
                            key={exam.id}
                            className="group flex flex-col border border-border bg-card hover:border-primary/50 transition-colors duration-300 rounded-none relative overflow-hidden"
                        >
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="mb-4">
                                    <span className={`inline-flex items-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-none ring-1 ring-inset ${exam.categoryColor}`}>
                                        {exam.category}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors text-foreground">
                                    {exam.title}
                                </h3>
                                
                                <div className="mt-auto space-y-4 pt-4 border-t border-border/50">
                                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center">
                                            <BookOpen className="w-4 h-4 mr-2 text-primary/70" />
                                            <span>{exam.questions} {t("featuredExams.questions", "câu hỏi")}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="w-4 h-4 mr-2 text-primary/70" />
                                            <span>{exam.minutes} {t("featuredExams.minutes", "phút")}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-2">
                                        <div className="flex items-center text-sm font-medium text-muted-foreground">
                                            <Users className="w-4 h-4 mr-2 text-primary/70" />
                                            <span>{exam.takers} {t("featuredExams.takers", "lượt thi")}</span>
                                        </div>
                                        <div className="text-sm font-bold uppercase text-primary">
                                            {t("featuredExams.free", "Miễn phí")}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Action Button */}
                            <button className="w-full py-4 border-t border-border bg-muted/30 text-foreground font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                                {t("featuredExams.takeExam", "Thi ngay")}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
