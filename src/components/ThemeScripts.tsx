"use client";
import { useEffect } from "react";

type S = { src: string } | { code: string };

// Theme is jQuery-based: replay its scripts in order after the markup is in the DOM.
export function ThemeScripts({ scripts }: { scripts: S[] }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        const el = document.createElement("script");
        if ("src" in s) {
          el.src = s.src;
          await new Promise<void>((done) => {
            el.onload = el.onerror = () => done();
            document.body.appendChild(el);
          });
          // DOM is already ready here; defer $(document).ready until later scripts (index.js) exist
          const jq = (window as unknown as { jQuery?: { holdReady?: (h: boolean) => void } }).jQuery;
          if (s.src.endsWith("/jquery.js")) jq?.holdReady?.(true);
        } else {
          el.textContent = s.code;
          try { document.body.appendChild(el); } catch {}
        }
      }
      (window as unknown as { jQuery?: { holdReady?: (h: boolean) => void } }).jQuery?.holdReady?.(false);
      // handlers bound to load/DOMContentLoaded were registered after those events fired
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
    return () => { cancelled = true; };
  }, [scripts]);
  return null;
}
