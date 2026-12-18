"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";

/**
 * Pinned inquiry bar for phones (below 768px), hidden on /inquire.
 * On pages whose opening already shows the inquiry action
 * (`[data-hero-actions]`), it waits until that action scrolls away, so
 * the primary action is never on screen twice.
 * Renders a spacer so the bar never covers the end of the page.
 */
export default function MobileInquireBar() {
  const pathname = usePathname();
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const target = document.querySelector("[data-hero-actions]");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting));
    observer.observe(target);
    return () => {
      observer.disconnect();
      setHeroVisible(false);
    };
  }, [pathname]);

  if (pathname === "/inquire") return null;

  return (
    <>
      <div aria-hidden="true" className="h-[calc(var(--bar-h)+env(safe-area-inset-bottom))] bg-deep md:hidden" />
      <div
        inert={heroVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-deep/90 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-500 ease-out-expo md:hidden ${
          heroVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <Button text="Start an inquiry" href="/inquire" variant="primary" className="w-full" />
      </div>
    </>
  );
}
