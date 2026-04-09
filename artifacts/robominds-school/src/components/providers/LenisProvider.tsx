import type { ReactNode } from "react";

/**
 * Placeholder for optional Lenis smooth scrolling. Add `lenis` and swap in
 * `ReactLenis` from `lenis/react` if you want library-smoothed scroll (SAGAN-style).
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
