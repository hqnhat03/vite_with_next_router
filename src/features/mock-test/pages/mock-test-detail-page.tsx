import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageLoading } from "@/components/ui/page-loading";
import { Button } from "@/components/ui/button";
import { useStartMockTest } from "@/features/mock-test/hook";
import type { MockTestDetail } from "@/features/mock-test/mock-test.dataHelper";
import { Link, useNavigate } from "@/router";
import { useTranslation } from "react-i18next";
import {
  Loader2,
  Play
} from "lucide-react";

export interface MockTestDetailPageProps {
  mockTestId: number;
  detail?: MockTestDetail;
  isLoading: boolean;
  isError: boolean;
}

export default function MockTestDetailPage({
  mockTestId,
  detail,
  isLoading,
  isError,
}: MockTestDetailPageProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { mutate: startMockTest, isPending: isStarting } = useStartMockTest();

  const handleStartTest = () => {
    startMockTest(
      { id: mockTestId },
      {
        onSuccess: (res) => {
          const attemptId = res.data?.test_attempt.id;

          if (!attemptId) {
            console.error("Missing attempt id in start mock test response", res);
            return;
          }

          navigate("/attempts/:id", {
            params: { id: String(attemptId) },
          });
        },
        onError: (err) => {
          console.error("Failed to start mock test", err);
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />

      {/* Loading State */}
      {isLoading && (
        <section className="py-16 px-6 flex-grow bg-background">
          <PageLoading
            message={t("mockTestDetailPage.loading", "Đang tải đề thi...")}
            className="py-0 min-h-[240px]"
          />
        </section>
      )}

      {/* Error / Not Found State */}
      {!isLoading && (isError || !detail) && (
        <section className="py-16 px-6 flex-grow bg-background flex flex-col justify-center items-center">
          <p className="text-muted-foreground text-lg">
            {t("mockTestDetailPage.notFound", "Không tìm thấy đề thi.")}
          </p>
          <Button variant="outline" className="mt-4 rounded-none" asChild>
            <Link to="/mock-tests">
              {t("mockTestDetailPage.backToList", "Quay lại danh sách")}
            </Link>
          </Button>
        </section>
      )}

      {/* Info Section */}
      {!isLoading && !isError && detail && (
        <section className="py-16 px-6 flex-grow bg-background">
          <div className="max-w-md mx-auto">
            <div className="border border-border bg-card p-6 flex flex-col gap-5">
              <h3 className="font-bold text-lg border-b border-border pb-4">
                {t("mockTestDetailPage.title", "Thông tin đề thi")}
              </h3>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between items-start gap-4">
                  <span className="text-muted-foreground shrink-0">
                    {t("mockTestDetailPage.fields.testName", "Tên đề")}
                  </span>
                  <span className="font-medium text-right">{detail.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {t("mockTestDetailPage.fields.duration", "Thời gian")}
                  </span>
                  <span className="font-medium">
                    {detail.duration_minutes} {t("mockTestDetailPage.units.minutes", "phút")}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {t("mockTestDetailPage.fields.questions", "Số câu hỏi")}
                  </span>
                  <span className="font-medium">
                    {detail.questions_count} {t("mockTestDetailPage.units.questions", "câu")}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {t("mockTestDetailPage.fields.submissions", "Số lượt làm bài")}
                  </span>
                  <span className="font-medium">{detail.submissions_count}</span>
                </div>
              </div>

              <Button 
                className="w-full rounded-none mt-2" 
                size="lg"
                onClick={handleStartTest}
                disabled={isStarting}
              >
                {isStarting ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Play className="w-4 h-4 mr-2" />
                )}
                {t("mockTestDetailPage.startTest", "Bắt đầu làm bài")}
              </Button>
              <Button variant="outline" className="w-full rounded-none" asChild>
                <Link to="/mock-tests">
                  {t("mockTestDetailPage.backToList", "Quay lại danh sách")}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
