"use client";

/**
 * Subscribe to demo-store changes. Returns a version counter that bumps on
 * mount and on every store write — use it as a dependency to re-read data:
 *
 *   const v = useStore();
 *   useEffect(() => setNews(getNews()), [v]);
 */

import { useEffect, useState } from "react";
import { ensureSeeded, STORE_EVENT } from "./store";

export function useStore() {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    ensureSeeded();
    setVersion((v) => v + 1);
    const handler = () => setVersion((v) => v + 1);
    window.addEventListener(STORE_EVENT, handler);
    return () => window.removeEventListener(STORE_EVENT, handler);
  }, []);

  return version;
}
