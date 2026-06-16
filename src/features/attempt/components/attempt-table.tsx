import { Button } from "@/components/ui/button";
import type { AttemptListItem } from "@/features/attempt/attempt.dataHelper";
import { Link } from "@/router";
import { CheckCircle2, Clock3, FileText, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface AttemptTableProps {
  attempts: AttemptListItem[];
}

function formatDateTime(value?: string | null) {
  if (!value) {
    return "--";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatDuration(totalSeconds?: number | null) {
  if (typeof totalSeconds !== "number" || !Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return "--";
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
}

function getStatusMeta(status: AttemptListItem["status"], t: (key: string, fallback: string) => string) {
  switch (status) {
    case "submitted":
      return {
        label: t("attemptsPage.statusSubmitted", "Đã nộp"),
        className:
          "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
      };
    case "expired":
      return {
        label: t("attemptsPage.statusExpired", "Hết hạn"),
        className:
          "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
      };
    default:
      return {
        label: t("attemptsPage.statusInProgress", "Đang làm"),
        className:
          "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800",
      };
  }
}

export function AttemptTable({ attempts }: AttemptTableProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col border border-border bg-card shadow-sm">
      <div className="hidden md:flex items-center px-6 py-4 border-b border-border bg-muted/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <div className="flex-1">{t("attemptsPage.columns.testName", "Bài thi")}</div>
        <div className="w-32 flex-shrink-0 text-center">{t("attemptsPage.columns.score", "Điểm")}</div>
        <div className="w-36 flex-shrink-0 text-center">{t("attemptsPage.columns.correct", "Đúng")}</div>
        <div className="w-36 flex-shrink-0 text-center">{t("attemptsPage.columns.timeSpent", "Thời gian làm")}</div>
        <div className="w-44 flex-shrink-0 text-center">{t("attemptsPage.columns.submittedAt", "Nộp lúc")}</div>
        <div className="w-36 flex-shrink-0 text-right">{t("attemptsPage.columns.action", "Thao tác")}</div>
      </div>

      {attempts.map((attempt, index) => {
        const status = getStatusMeta(attempt.status, t);

        return (
          <div
            key={attempt.test_submission_id}
            className={`group flex flex-col md:flex-row items-start md:items-center p-4 md:px-6 md:py-4 transition-colors duration-200 hover:bg-primary/5 ${
              index !== attempts.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className="flex-1 w-full min-w-0 mb-3 md:mb-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-semibold ${status.className}`}>
                  {status.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  #{attempt.test_submission_id}
                </span>
              </div>

              <h3 className="text-base font-semibold group-hover:text-primary transition-colors">
                {attempt.mock_test_name}
              </h3>

              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span>
                  {t("attemptsPage.meta.questions", "Số câu")}: {attempt.total_questions}
                </span>
                <span>
                  {t("attemptsPage.meta.answered", "Đã trả lời")}: {attempt.answered_questions_count}
                </span>
                <span>
                  {t("attemptsPage.meta.duration", "Thời lượng đề")}: {attempt.duration_minutes} {t("featuredExams.minutes", "phút")}
                </span>
                <span>
                  {t("attemptsPage.meta.startedAt", "Bắt đầu")}: {formatDateTime(attempt.started_at)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-0 w-full md:w-auto text-sm text-muted-foreground mb-4 md:mb-0">
              <div className="w-auto md:w-32 flex items-center md:justify-center gap-1.5 shrink-0">
                <Target className="w-4 h-4 md:hidden text-primary/70" />
                <span className="font-semibold text-foreground">{attempt.score ?? "--"}</span>
              </div>

              <div className="w-auto md:w-36 flex items-center md:justify-center gap-1.5 shrink-0">
                <CheckCircle2 className="w-4 h-4 md:hidden text-primary/70" />
                <span>
                  {attempt.correct_count ?? 0}/{attempt.total_questions}
                </span>
              </div>

              <div className="w-auto md:w-36 flex items-center md:justify-center gap-1.5 shrink-0">
                <Clock3 className="w-4 h-4 md:hidden text-primary/70" />
                <span>{formatDuration(attempt.time_spent_in_seconds)}</span>
              </div>

              <div className="w-full md:w-44 text-left md:text-center shrink-0">
                {formatDateTime(attempt.submit_time)}
              </div>
            </div>

            <div className="w-full md:w-36 flex-shrink-0 flex justify-end items-center">
              <Button asChild variant="link" size="sm" className="w-full md:w-auto px-0">
                <Link to="/attempts/:id/result" params={{ id: String(attempt.test_submission_id) }}>
                  <FileText className="w-4 h-4 mr-1" />
                  {t("attemptsPage.viewResult", "Xem kết quả")}
                </Link>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
