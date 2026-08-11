import { useEffect } from "react";

/**
 * Adds the `in` class to every `.reveal` element as it scrolls into view.
 * Falls back to revealing everything immediately if IntersectionObserver
 * is unavailable, and includes a safety net so content is never left hidden.
 */
export default function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));

    // safety net: reveal anything still hidden but on-screen shortly after load
    const t = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
      });
    }, 1400);

    return () => {
      obs.disconnect();
      clearTimeout(t);
    };
  }, []);
}
