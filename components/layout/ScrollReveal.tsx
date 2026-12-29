"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR =
  '.label.text-brass-deep, .label.text-brass, .label[class*="D1A850"], [data-reveal]';

/**
 * Marks golden eyebrow labels as visible once they scroll into view.
 * The visual treatment lives in globals.css; with JavaScript off, or with
 * reduced motion on, the labels are simply shown.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    (window as unknown as { __revealOk?: boolean }).__revealOk = true;
    if (typeof IntersectionObserver === "undefined") {
      document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (!seen.has(el) && !el.classList.contains("is-in")) {
          seen.add(el);
          io.observe(el);
        }
      });
    scan();
    // pick up labels rendered later (data loading, tabs, route changes)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
