import { useEffect } from "react";
import { pauseScroll } from "../lib/scroll";

// Locks page scrolling (native and smooth-scroll) while a modal is open.
export function useLockScroll(active = true) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseScroll(true);
    return () => {
      document.body.style.overflow = prev;
      pauseScroll(false);
    };
  }, [active]);
}
