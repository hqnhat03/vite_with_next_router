import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { AttemptDetail } from "@/features/attempt/attempt.dataHelper";
import AttemptTimer from "@/features/attempt/components/attempt-timer";
import { useSaveAttemptAnswer, useSubmitAttempt } from "@/features/attempt/hook";
import type { ApiResponse } from "@/lib/axios";
import { Link, useNavigate } from "@/router";
import { useQueryClient } from "@tanstack/react-query";
import katex from "katex";
import "katex/dist/katex.min.css";
import { ArrowLeft, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.bubble.css";
import { toast } from "sonner";

if (typeof window !== "undefined") {
  (window as Window & { katex?: typeof katex }).katex = katex;
}

type SelectedAnswers = Record<number, number | null>;

export interface AttemptPageProps {
  attempt: AttemptDetail;
}

function getInitialAnswers(attempt: AttemptDetail): SelectedAnswers {
  return attempt.questions.reduce<SelectedAnswers>((acc, question) => {
    acc[question.question_id] = question.selected_choice_id;
    return acc;
  }, {});
}

function getErrorMessage(error: unknown, fallback: string) {
  const apiError = error as ApiResponse | undefined;
  return apiError?.message || fallback;
}

export default function AttemptPage({ attempt }: AttemptPageProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { mutateAsync: saveAttemptAnswer, isPending: isSaving } = useSaveAttemptAnswer();
  const { mutateAsync: submitAttempt, isPending: isSubmitting } = useSubmitAttempt();
  const redirectTimeoutRef = useRef<number | null>(null);

  const [selectedAnswers, setSelectedAnswers] = useState<SelectedAnswers>(() =>
    getInitialAnswers(attempt),
  );
  const [pendingAnswers, setPendingAnswers] = useState<SelectedAnswers>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [hasReachedTimeLimit, setHasReachedTimeLimit] = useState(false);
  const [isRedirectingToResult, setIsRedirectingToResult] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current !== null) {
        window.clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  const isSubmitted = Boolean(attempt.submit_time) || hasSubmitted;
  const isExpired = Boolean(attempt.is_expired) || hasReachedTimeLimit;
  const isLocked = isSubmitted || isExpired;
  const pendingCount = Object.keys(pendingAnswers).length;
  const answeredCount = Object.values(selectedAnswers).filter((value) => value !== null).length;

  useEffect(() => {
    setSelectedAnswers(getInitialAnswers(attempt));
    setPendingAnswers({});
    setHasSubmitted(Boolean(attempt.submit_time));
    setHasReachedTimeLimit(Boolean(attempt.is_expired));
    setIsRedirectingToResult(false);
  }, [attempt]);

  const handleSelectAnswer = (questionId: number, choiceId: number) => {
    if (isLocked) {
      return;
    }

    setSelectedAnswers((prev) => {
      const currentValue = prev[questionId] ?? null;
      const nextValue = currentValue === choiceId ? null : choiceId;

      setPendingAnswers((pendingPrev) => ({
        ...pendingPrev,
        [questionId]: nextValue,
      }));

      return {
        ...prev,
        [questionId]: nextValue,
      };
    });
  };

  const savePendingAnswers = async (silent = false) => {
    const entries = Object.entries(pendingAnswers);
    if (entries.length === 0) {
      if (!silent) {
        toast.info(t("attemptPage.toasts.noChanges", "Không có thay đổi để lưu."));
      }
      return true;
    }

    try {
      const payload = {
        test_submission_id: attempt.test_submission_id,
        answers: entries.map(([questionId, answer]) => ({
          question_id: Number(questionId),
          answer,
        })),
      };

      await saveAttemptAnswer(payload);

      setPendingAnswers({});
      await queryClient.invalidateQueries({ queryKey: ["attempt", attempt.test_submission_id] });

      if (!silent) {
        toast.success(t("attemptPage.toasts.saveSuccess", "Đã lưu câu trả lời."));
      }

      return true;
    } catch (error) {
      toast.error(
        getErrorMessage(error, t("attemptPage.toasts.saveError", "Lưu câu trả lời thất bại.")),
      );
      return false;
    }
  };

  const handleSaveAnswer = async () => {
    if (isLocked || isSaving || isSubmitting || isRedirectingToResult) {
      return;
    }

    await savePendingAnswers();
  };

  const handleSubmit = async () => {
    if (isLocked || isRedirectingToResult) {
      return;
    }

    const saveSuccess = await savePendingAnswers(true);
    if (!saveSuccess) {
      return;
    }

    try {
      const response = await submitAttempt({
        test_submission_id: attempt.test_submission_id,
      });

      setHasSubmitted(true);
      setIsRedirectingToResult(true);
      await queryClient.invalidateQueries({ queryKey: ["attempt", attempt.test_submission_id] });
      toast.success(
        response.message ||
          t(
            "attemptPage.toasts.submitSuccess",
            "Nộp bài thành công. Đang chuyển sang trang kết quả trong 3 giây.",
          ),
      );

      if (redirectTimeoutRef.current !== null) {
        window.clearTimeout(redirectTimeoutRef.current);
      }

      redirectTimeoutRef.current = window.setTimeout(() => {
        navigate("/attempts/:id/result", {
          params: { id: String(attempt.test_submission_id) },
        });
      }, 3000);
    } catch (error) {
      setIsRedirectingToResult(false);
      toast.error(
        getErrorMessage(error, t("attemptPage.toasts.submitError", "Nộp bài thất bại.")),
      );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <section className="px-6 pt-10 pb-6 border-b border-border bg-primary/5">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-[0.24em] text-primary font-semibold">
                {t("attemptPage.eyebrow", "Attempt Review")}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {attempt.mock_test_name}
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                {t(
                  "attemptPage.description",
                  "Chọn đáp án, lưu thay đổi và nộp bài ngay trên trang này.",
                )}
              </p>
            </div>

            <Button asChild variant="outline" className="rounded-none">
              <Link to="/mock-tests">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t("attemptPage.backToList", "Danh sách đề thi")}
              </Link>
            </Button>
          </div>

          {isExpired && !isSubmitted && (
            <div className="border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {t(
                "attemptPage.alerts.expired",
                "Bài làm đã hết thời gian. Hệ thống đã khóa thao tác lưu câu trả lời mới.",
              )}
            </div>
          )}

          {isSubmitted && (
            <div className="border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              {t(
                "attemptPage.alerts.submitted",
                "Bài làm đã được nộp. Bạn chỉ có thể xem lại đáp án đã chọn.",
              )}
            </div>
          )}

          {isRedirectingToResult && (
            <div className="border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
              {t(
                "attemptPage.alerts.redirecting",
                "Nộp bài thành công. Hệ thống sẽ chuyển sang trang kết quả sau 3 giây.",
              )}
            </div>
          )}

        </div>
      </section>

      <section className="flex-1 px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-10">
          <div className="space-y-6 lg:col-span-7">
            {attempt.questions.map((question) => (
              <article
                id={`question-${question.id}`}
                key={question.id}
                className="border border-border bg-card p-5 md:p-6 scroll-m-24"
              >
                <div className="flex items-start gap-2">
                  <div className="text-lg font-bold shrink-0">
                    {t("attemptPage.questionLabel", "Câu {{number}}.", {
                      number: question.question_no,
                    })}
                  </div>
                  <div className="text-lg font-semibold min-w-0 flex-1 [&_.ql-editor]:p-0">
                    <ReactQuill value={question.content as never} readOnly={true} theme="bubble" />
                  </div>
                </div>

                <Separator className="my-5" />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {question.choices.map((choice, index) => {
                    const isSelected = selectedAnswers[question.question_id] === choice.id;

                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={isLocked || isSaving || isSubmitting}
                        onClick={() => handleSelectAnswer(question.question_id, choice.id)}
                        className={[
                          "border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-70",
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border bg-background",
                          !isLocked ? "hover:border-primary/60 hover:bg-muted/30" : "",
                        ].join(" ")}
                      >
                        <div className="flex items-start gap-3">
                          {isSelected ? (
                            <CheckCircle2 className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                          )}
                          <div className="flex items-start gap-2 w-full min-w-0">
                            <div className="text-base font-semibold text-foreground shrink-0">
                              {String.fromCharCode(65 + index)}.
                            </div>
                            <div className="flex-1 min-w-0 [&_.ql-editor]:p-0">
                              <ReactQuill value={choice.content as never} readOnly={true} theme="bubble" />
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit border border-border bg-card p-5 space-y-8 lg:col-span-3 lg:sticky lg:top-24">
            <AttemptTimer
              startedAt={attempt.started_at}
              durationMinutes={attempt.duration_minutes}
              isExpired={isExpired}
              isSubmitted={isSubmitted}
              onExpire={() => {
                setHasReachedTimeLimit(true);
              }}
            />

            <div className="space-y-4">
              <h3 className="text-sm font-bold">
                {t("attemptPage.questionMap", "Bản đồ câu hỏi")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {attempt.questions.map((q) => {
                  const isAnswered = (selectedAnswers[q.question_id] ?? null) !== null;
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        document.getElementById(`question-${q.id}`)?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className={[
                        "w-10 h-10 flex items-center justify-center rounded text-sm font-medium border transition-colors hover:opacity-80",
                        isAnswered
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-muted-foreground border-border hover:bg-muted",
                      ].join(" ")}
                    >
                      {q.question_no}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 space-y-3 border-t border-border">
              <div className="text-sm text-muted-foreground">
                {t("attemptPage.summary.answered", "Đã trả lời {{answered}}/{{total}} câu", {
                  answered: answeredCount,
                  total: attempt.questions.length,
                })}
                {pendingCount > 0
                  ? ` • ${t(
                      "attemptPage.summary.pending",
                      "{{count}} thay đổi chưa lưu",
                      { count: pendingCount },
                    )}`
                  : ""}
              </div>
              <Button
                variant="outline"
                className="w-full font-semibold"
                disabled={
                  isLocked || isSaving || isSubmitting || isRedirectingToResult || pendingCount === 0
                }
                onClick={() => {
                  void handleSaveAnswer();
                }}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t("attemptPage.actions.saveLoading", "Đang lưu...")}
                  </>
                ) : (
                  t("attemptPage.actions.save", "Lưu câu trả lời")
                )}
              </Button>
              <Button
                className="w-full font-semibold"
                disabled={isLocked || isSaving || isSubmitting || isRedirectingToResult}
                onClick={() => {
                  void handleSubmit();
                }}
              >
                {isSubmitting || isRedirectingToResult ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {isRedirectingToResult
                      ? t("attemptPage.actions.redirectLoading", "Đang chuyển trang...")
                      : t("attemptPage.actions.submitLoading", "Đang nộp bài...")}
                  </>
                ) : (
                  t("attemptPage.actions.submit", "Nộp bài")
                )}
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
