import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageLoading } from "@/components/ui/page-loading";
import { AttemptTable } from "@/features/attempt/components/attempt-table";
import type { AttemptListItem } from "@/features/attempt/attempt.dataHelper";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export interface AttemptListPageProps {
  attempts: AttemptListItem[];
  isLoading: boolean;
  footerContent?: ReactNode;
}

export default function AttemptListPage({
  attempts,
  isLoading,
  footerContent,
}: AttemptListPageProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />

      <section className="pt-32 pb-16 px-6 relative overflow-hidden flex-none">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {t("attemptsPage.title", "Lịch sử làm bài")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10">
            {t(
              "attemptsPage.subtitle",
              "Theo dõi các lượt làm bài đã nộp, xem điểm số, thời gian hoàn thành và mở lại trang kết quả bất cứ lúc nào.",
            )}
          </p>
        </div>
      </section>

      <section className="py-16 px-6 flex-grow bg-background">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <PageLoading />
          ) : attempts.length > 0 ? (
            <div className="flex flex-col gap-6">
              <AttemptTable attempts={attempts} />
              {footerContent}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {t("attemptsPage.emptyTitle", "Chưa có lượt làm bài nào")}
              </h3>
              <p className="text-muted-foreground">
                {t(
                  "attemptsPage.emptySubtitle",
                  "Sau khi nộp bài thi thử, kết quả của bạn sẽ xuất hiện tại đây.",
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
