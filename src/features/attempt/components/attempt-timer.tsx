import { Clock3 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export interface AttemptTimerProps {
  startedAt: string;
  durationMinutes: number;
  isExpired?: boolean;
  isSubmitted?: boolean;
  onExpire?: () => void;
}

function getRemainingSeconds(startedAt: string, durationMinutes: number) {
  const startedAtMs = new Date(startedAt).getTime();

  if (!Number.isFinite(startedAtMs) || durationMinutes <= 0) {
    return null;
  }

  const expiresAtMs = startedAtMs + durationMinutes * 60 * 1000;
  const remainingMs = expiresAtMs - Date.now();

  return Math.max(0, Math.floor(remainingMs / 1000));
}

function formatRemainingTime(totalSeconds: number | null) {
  if (totalSeconds === null) {
    return "--:--:--";
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

export default function AttemptTimer({
  startedAt,
  durationMinutes,
  isExpired = false,
  isSubmitted = false,
  onExpire,
}: AttemptTimerProps) {
  const { t } = useTranslation();
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(() =>
    getRemainingSeconds(startedAt, durationMinutes),
  );
  const hasTriggeredExpireRef = useRef(false);

  useEffect(() => {
    setRemainingSeconds(getRemainingSeconds(startedAt, durationMinutes));
    hasTriggeredExpireRef.current = false;
  }, [durationMinutes, startedAt]);

  useEffect(() => {
    if (isExpired || isSubmitted) {
      return;
    }

    const updateRemainingSeconds = () => {
      const nextValue = getRemainingSeconds(startedAt, durationMinutes);
      setRemainingSeconds(nextValue);

      if (nextValue === 0 && !hasTriggeredExpireRef.current) {
        hasTriggeredExpireRef.current = true;
        onExpire?.();
      }
    };

    updateRemainingSeconds();
    const intervalId = window.setInterval(updateRemainingSeconds, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [durationMinutes, isExpired, isSubmitted, onExpire, startedAt]);

  const status = useMemo(() => {
    if (isSubmitted) {
      return {
        label: t("attemptTimer.submitted", "Đã nộp bài"),
        className: "border-emerald-300 bg-emerald-50 text-emerald-900",
      };
    }

    if (isExpired || remainingSeconds === 0) {
      return {
        label: t("attemptTimer.expired", "Hết thời gian"),
        className: "border-rose-300 bg-rose-50 text-rose-900",
      };
    }

    return {
      label: t("attemptTimer.remaining", "Thời gian còn lại"),
      className: "border-primary/20 bg-primary/5 text-foreground",
    };
  }, [isExpired, isSubmitted, remainingSeconds, t]);

  return (
    <div className={`border px-4 py-3 ${status.className}`}>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
        <Clock3 className="h-4 w-4" />
        <span>{status.label}</span>
      </div>
      <div className="mt-2 font-mono text-3xl font-bold tabular-nums">
        {isSubmitted ? "00:00:00" : formatRemainingTime(remainingSeconds)}
      </div>
    </div>
  );
}
