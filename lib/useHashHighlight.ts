"use client";

import { useEffect, useState } from "react";

/** Reads the URL hash and scrolls the matching element into view, so citation
 * links from the handover brief land on and highlight the source record. */
export function useHashHighlight(): string | null {
  const [hash, setHash] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      const h = window.location.hash.replace("#", "");
      setHash(h || null);
      if (h) {
        requestAnimationFrame(() => {
          document.getElementById(h)?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return hash;
}
