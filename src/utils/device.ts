export const MOBILE_BREAKPOINT_PX = 768;

export function isMobile(): boolean {
  if (typeof window === "undefined") return false;
  if (typeof window.matchMedia === "function") {
    return window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX}px)`).matches;
  }
  const width = window.innerWidth || document.documentElement.clientWidth;
  return width <= MOBILE_BREAKPOINT_PX;
}
