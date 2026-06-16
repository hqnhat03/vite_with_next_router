import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type {
  AttemptChoice,
  AttemptResultDetail,
  AttemptResultQuestion,
} from "@/features/attempt/attempt.dataHelper";
import { normalizeLanguage } from "@/lib/language";
import { ArrowLeft, CheckCircle2, Circle, CircleAlert } from "lucide-react";
import type { TFunction } from "i18next";
import katex from "katex";
import "katex/dist/katex.min.css";
import { useTranslation } from "react-i18next";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.bubble.css";
import { Link } from "react-router";

if (typeof window !== "undefined") {
  (window as Window & { katex?: typeof katex }).katex = katex;
}

export interface AttemptResultPageProps {
  attemptResult: AttemptResultDetail;
}

function getLocaleFromLanguage(language?: string) {
  switch (normalizeLanguage(language)) {
    case "en":
      return "en-US";
    case "ja":
      return "ja-JP";
    case "vi":
    default:
      return "vi-VN";
  }
}

function formatDuration(totalSeconds: number, t: TFunction) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return "--";
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return t("attemptResultPage.duration.hours", {
      hours,
      minutes,
      seconds,
      defaultValue: "{{hours}}h {{minutes}}m {{seconds}}s",
    });
  }

  if (minutes > 0) {
    return t("attemptResultPage.duration.minutes", {
      minutes,
      seconds,
      defaultValue: "{{minutes}}m {{seconds}}s",
    });
  }

  return t("attemptResultPage.duration.seconds", {
    seconds,
    defaultValue: "{{seconds}}s",
  });
}

function formatDateTime(value: string | null | undefined, locale: string) {
  if (!value) {
    return "--";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getQuestionStatus(question: AttemptResultQuestion, t: TFunction) {
  if (question.student_result === 1) {
    return {
      label: t("attemptResultPage.status.correct", "Chính xác"),
      className:
        "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/80 dark:text-emerald-200",
      mapClassName:
        "border-emerald-500 bg-emerald-500 text-white dark:border-emerald-400 dark:bg-emerald-600 dark:text-white",
    };
  }

  if (question.selected_choice_id !== null) {
    return {
      label: t("attemptResultPage.status.incorrect", "Sai"),
      className:
        "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/80 dark:text-rose-200",
      mapClassName:
        "border-rose-500 bg-rose-500 text-white dark:border-rose-400 dark:bg-rose-600 dark:text-white",
    };
  }

  return {
    label: t("attemptResultPage.status.unanswered", "Bỏ trống"),
    className: "border-amber-300 bg-amber-50 text-amber-900",
    mapClassName: "border-amber-500 bg-amber-500 text-white",
  };
}

function getChoiceClassName(question: AttemptResultQuestion, choice: AttemptChoice) {
  const isSelected = question.selected_choice_id === choice.id;
  const isCorrect = question.correct_choice_id === choice.id;

  if (isCorrect) {
    return "border-emerald-400 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/70";
  }

  if (isSelected) {
    return "border-rose-400 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/70";
  }

  return "border-border bg-background";
}

function getChoiceIcon(question: AttemptResultQuestion, choice: AttemptChoice) {
  const isSelected = question.selected_choice_id === choice.id;
  const isCorrect = question.correct_choice_id === choice.id;

  if (isCorrect) {
    return <CheckCircle2 className="w-5 h-5 mt-0.5 text-emerald-600 dark:text-emerald-300 shrink-0" />;
  }

  if (isSelected) {
    return <CircleAlert className="w-5 h-5 mt-0.5 text-rose-600 dark:text-rose-300 shrink-0" />;
  }

  return <Circle className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />;
}

function getChoiceLabel(question: AttemptResultQuestion, choiceId: number | null) {
  if (choiceId === null) {
    return null;
  }

  const choiceIndex = question.choices.findIndex((choice) => choice.id === choiceId);

  if (choiceIndex < 0) {
    return null;
  }

  return String.fromCharCode(65 + choiceIndex);
}

export default function AttemptResultPage({ attemptResult }: AttemptResultPageProps) {
  const { t, i18n } = useTranslation();
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage || i18n.language);
  const answeredCount = attemptResult.questions.filter(
    (question) => question.selected_choice_id !== null,
  ).length;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <section className="px-6 pt-10 pb-6 border-b border-border bg-primary/5">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-[0.24em] text-primary font-semibold">
                {t("attemptResultPage.eyebrow", "Attempt Result")}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {attemptResult.mock_test_name}
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                {t(
                  "attemptResultPage.description",
                  "Xem lại đáp án đã chọn, đáp án đúng và kết quả từng câu hỏi.",
                )}
              </p>
            </div>

            <Button asChild variant="outline" className="rounded-none">
              <Link to="/mock-tests">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t("attemptResultPage.backToList", "Danh sách đề thi")}
              </Link>
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="border border-border bg-card px-4 py-3">
              <div className="text-xs uppercase text-muted-foreground">
                {t("attemptResultPage.summary.score", "Điểm")}
              </div>
              <div className="text-2xl font-bold">{attemptResult.score}</div>
            </div>
            <div className="border border-border bg-card px-4 py-3">
              <div className="text-xs uppercase text-muted-foreground">
                {t("attemptResultPage.summary.correct", "Đúng")}
              </div>
              <div className="text-2xl font-bold">
                {attemptResult.correct_count}/{attemptResult.total_questions}
              </div>
            </div>
            <div className="border border-border bg-card px-4 py-3">
              <div className="text-xs uppercase text-muted-foreground">
                {t("attemptResultPage.summary.timeSpent", "Thời gian làm")}
              </div>
              <div className="text-2xl font-bold">
                {formatDuration(attemptResult.time_spent_in_seconds, t)}
              </div>
            </div>
            <div className="border border-border bg-card px-4 py-3">
              <div className="text-xs uppercase text-muted-foreground">
                {t("attemptResultPage.summary.submittedAt", "Nộp bài lúc")}
              </div>
              <div className="text-sm font-semibold">
                {formatDateTime(attemptResult.submit_time, locale)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-10">
          <div className="space-y-6 lg:col-span-7">
            {attemptResult.questions.map((question) => {
              const status = getQuestionStatus(question, t);
              const selectedLabel = getChoiceLabel(question, question.selected_choice_id);
              const correctLabel = getChoiceLabel(question, question.correct_choice_id);

              return (
                <article
                  id={`question-${question.question_id}`}
                  key={`${question.question_id}-${question.question_no}`}
                  className="border border-border bg-card p-5 md:p-6 scroll-m-24"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-2 min-w-0">
                      <div className="text-lg font-bold shrink-0">
                        {t("attemptResultPage.questionLabel", "Câu {{number}}.", {
                          number: question.question_no,
                        })}
                      </div>
                      <div className="text-lg font-semibold min-w-0 flex-1 [&_.ql-editor]:p-0">
                        <ReactQuill value={question.content as never} readOnly={true} theme="bubble" />
                      </div>
                    </div>

                    <div className={`border px-3 py-1 text-sm font-semibold ${status.className}`}>
                      {status.label}
                    </div>
                  </div>

                  <Separator className="my-5" />

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {question.choices.map((choice, index) => (
                      <div
                        key={choice.id}
                        className={`border p-4 text-left ${getChoiceClassName(question, choice)}`}
                      >
                        <div className="flex items-start gap-3">
                          {getChoiceIcon(question, choice)}
                          <div className="flex items-start gap-2 w-full min-w-0">
                            <div className="text-base font-semibold text-foreground shrink-0">
                              {String.fromCharCode(65 + index)}.
                            </div>
                            <div className="flex-1 min-w-0 [&_.ql-editor]:p-0">
                              <ReactQuill value={choice.content as never} readOnly={true} theme="bubble" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3 text-sm">
                    <div className="border border-border bg-background px-3 py-2">
                      {t("attemptResultPage.answer.selected", "Bạn chọn")}:{" "}
                      <span className="font-semibold">
                        {selectedLabel ??
                          t("attemptResultPage.answer.unanswered", "Chưa trả lời")}
                      </span>
                    </div>
                    <div className="border border-border bg-background px-3 py-2">
                      {t("attemptResultPage.answer.correct", "Đáp án đúng")}:{" "}
                      <span className="font-semibold">{correctLabel ?? "--"}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="h-fit border border-border bg-card p-5 space-y-8 lg:col-span-3 lg:sticky lg:top-24">
            <div className="space-y-4">
              <h3 className="text-sm font-bold">
                {t("attemptResultPage.questionMap", "Bản đồ câu hỏi")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {attemptResult.questions.map((question) => {
                  const status = getQuestionStatus(question, t);

                  return (
                    <button
                      key={`${question.question_id}-${question.question_no}`}
                      type="button"
                      onClick={() => {
                        document.getElementById(`question-${question.question_id}`)?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className={`h-10 min-w-10 border px-3 text-sm font-semibold transition-colors hover:opacity-90 ${status.mapClassName}`}
                    >
                      {question.question_no}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="border border-border bg-background px-4 py-3">
                {t("attemptResultPage.meta.startedAt", "Bắt đầu")}:{" "}
                <span className="font-semibold">
                  {formatDateTime(attemptResult.started_at, locale)}
                </span>
              </div>
              <div className="border border-border bg-background px-4 py-3">
                {t("attemptResultPage.meta.answered", "Đã trả lời")}:{" "}
                <span className="font-semibold">
                  {t("attemptResultPage.meta.answeredValue", "{{answered}}/{{total}} câu", {
                    answered: answeredCount,
                    total: attemptResult.total_questions,
                  })}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
