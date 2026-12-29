import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scrolls to the top on a new page, or to the section a link names (`/page#section`).
// Section targets set their own `scroll-margin-top` so they clear the sticky header.
// Pages load lazily, so the section may not exist yet: wait for it briefly, and stop
// waiting as soon as the visitor scrolls or presses a key.
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();
  const firstKey = useRef(key);

  useEffect(() => {
    const isFirstLoad = key === firstKey.current;
    // Back and forward keep the browser's own scroll position; a first load still honors its section.
    if (navType === "POP" && !isFirstLoad) return;

    let id = "";
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      id = "";
    }
    if (!id) {
      if (navType !== "POP") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    let done = false;
    const go = () => {
      const target = document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView({ behavior: "instant", block: "start" });
      if (target.tabIndex === -1) target.focus({ preventScroll: true });
      return true;
    };
    const stop = () => {
      if (done) return;
      done = true;
      observer.disconnect();
      resize?.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    // Re-apply while the page above the section finishes laying out (lazy content, fonts).
    const observer = new MutationObserver(() => go());
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => go());
    const timer = window.setTimeout(stop, 2500);
    if (!go() && navType !== "POP") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    observer.observe(document.body, { childList: true, subtree: true });
    resize?.observe(document.body);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return stop;
  }, [pathname, hash, key, navType]);

  return null;
};

export default ScrollToTop;
