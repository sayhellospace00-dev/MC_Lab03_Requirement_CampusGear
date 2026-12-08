import { useEffect, useState } from "react";
import type { BorrowStatus } from "@/types/borrow";

export const STATUS_STEPS: {
  value: BorrowStatus;
  label: string;
}[] = [
  { value: "pending", label: "Chờ duyệt" },
  { value: "approved", label: "Đã duyệt" },
  { value: "ready", label: "Sẵn sàng nhận máy" },
];

export function useBorrowStatus(
  intervalSeconds = 4,
  enabled = true
) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const totalDuration =
    (STATUS_STEPS.length - 1) * intervalSeconds;

  const stepIndex = Math.min(
    Math.floor(elapsedSeconds / intervalSeconds),
    STATUS_STEPS.length - 1
  );

  const isDone = stepIndex === STATUS_STEPS.length - 1;

  useEffect(() => {
    if (!enabled || isDone) return;

    const id = setInterval(() => {
      setElapsedSeconds((current) =>
        Math.min(current + 1, totalDuration)
      );
    }, 1000);

    return () => clearInterval(id);
  }, [enabled, isDone, totalDuration]);

  const secondsLeft = isDone
    ? 0
    : intervalSeconds - (elapsedSeconds % intervalSeconds);

  return {
    stepIndex,
    isDone,
    status: STATUS_STEPS[stepIndex].value,
    countdownText: `00:${String(secondsLeft).padStart(2, "0")}`,
  };
}