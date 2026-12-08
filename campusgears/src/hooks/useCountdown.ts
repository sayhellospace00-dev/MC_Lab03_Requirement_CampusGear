import { useEffect, useState } from "react";

export function useCountdown(startSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(startSeconds);

  const isOver = secondsLeft === 0;

  useEffect(() => {
    if (isOver) return;

    const id = setInterval(() => {
      setSecondsLeft((current) =>
        Math.max(0, current - 1)
      );
    }, 1000);

    return () => clearInterval(id);
  }, [isOver]);

  const minutes = String(
    Math.floor(secondsLeft / 60)
  ).padStart(2, "0");

  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return {
    text: `${minutes}:${seconds}`,
    isOver,
  };
}