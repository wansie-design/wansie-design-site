import { useEffect, useState } from "react";

export function isTouchable() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer:coarse)").matches
  );
}

export function useNotTouchable() {
  const [notTouchable, setNotTouchable] = useState(true);

  useEffect(() => {
    const touchable = isTouchable();
    setNotTouchable(!touchable);
  }, []);

  return notTouchable;
}
