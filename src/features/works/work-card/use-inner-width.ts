import { useEffect, useLayoutEffect, useState } from "react";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export interface UseInnerWidthProps {
  debounceTime: number;
}

export function useInnerWidth({ debounceTime }: UseInnerWidthProps) {
  const [innerWidth, setInnerWidth] = useState<number | undefined>(undefined);
  const debouncedInnerWidth = useDebounce(innerWidth, debounceTime);

  useLayoutEffect(() => {
    const resizeHandler = () => {
      setInnerWidth(window.innerWidth);
    };

    resizeHandler();

    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return debouncedInnerWidth;
}
