import { useTranslation } from "react-i18next";
export function TestimonialsSection() {
    const { t } = useTranslation();

    const testimonials = [
        {
            name: "Nguyễn Văn A",
            content: "Nền tảng tuyệt vời! Các đề thi rất bám sát thực tế, giao diện dễ sử dụng giúp tôi làm quen với áp lực phòng thi. Đặc biệt là phần giải thích đáp án rất chi tiết.",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
        },
        {
            name: "Trần Thị B",
            content: "Nhờ luyện thi trên này mà mình đã đạt điểm số mong muốn ở kỳ thi đánh giá năng lực. Cảm ơn hệ thống rất nhiều! Giao diện siêu mượt và không bị lỗi vặt.",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
        },
        {
            name: "Lê Văn C",
            content: "Hệ thống chấm điểm và phân tích kết quả chi tiết giúp tôi biết được điểm yếu của mình để cải thiện nhanh chóng. Rất đáng để đầu tư thời gian học.",
            avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d"
        }
    ];

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center space-y-4 mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                        {t("testimonials.title")}
                    </h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        {t("testimonials.subtitle")}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, i) => (
                        <div key={i} className="bg-secondary/30 border p-8 flex flex-col justify-between hover:bg-secondary/50 transition-colors duration-300">
                            <div className="space-y-6">
                                <p className="text-muted-foreground leading-relaxed italic text-lg">
                                    "{testimonial.content}"
                                </p>
                            </div>
                            <div className="mt-8 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-none overflow-hidden border bg-muted shrink-0">
                                    <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground uppercase tracking-wider text-sm">{testimonial.name}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
