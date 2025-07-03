import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function usePathnameChange(callback: () => void) {
  const pathname = usePathname();

  useEffect(() => {
    callback?.();
    // ignore callback
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}
