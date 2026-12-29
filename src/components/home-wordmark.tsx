"use client";

import Link from "next/link";

export function HomeWordmark({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link className="wordmark" href="/#top" aria-label="Aditto, home" onNavigate={(event) => {
      onNavigate?.();
      if (window.location.pathname !== "/") return;

      event.preventDefault();
      if (window.location.hash !== "#top") window.history.pushState(null, "", "#top");
      window.scrollTo({ top: 0 });
    }}>
      <img className="brand-mark" src="/brand/aditto-mark.webp" width={42} height={27} alt="" />
      <span className="brand-word" aria-hidden="true" />
    </Link>
  );
}
