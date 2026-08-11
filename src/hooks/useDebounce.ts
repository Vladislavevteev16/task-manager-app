import { useRef, useCallback } from "react";

export const useDebounce = <T extends (value: string) => void>(
  callback: T,
  delay: number = 200,
) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(
    (value: string) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        callback(value);
      }, delay);
    },
    [callback, delay],
  );
};
