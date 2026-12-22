"use client";

import { type ComponentPropsWithRef, useEffect, useState } from "react";

import { cn } from "./lib/cn";

function isTouchable() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer:coarse)").matches
  );
}

export function HideScrollbarOnTouchable({
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  const [touchable, setTouchable] = useState(false);

  useEffect(() => {
    const touchable = isTouchable();
    setTouchable(touchable);
  }, []);

  return (
    <div className={cn(touchable && "scroll-hidden", className)} {...rest} />
  );
}
