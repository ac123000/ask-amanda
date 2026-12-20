import { useEffect, useRef, useState } from "react";
import IntroScreen from "@/components/intro/IntroScreen";
import { INTRO_SCREENS } from "@/lib/amandaIntro";
import { BACKGROUND } from "@/lib/amandaConfig";
import { cn } from "@/lib/utils";

export default function IntroOverlay({ open, onFinish, onSkip }) {
  const scrollerRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!open || !el) return;
    const onScroll = () => {
      const index = Math.round(el.scrollTop / el.clientHeight);
      setActive(Math.min(INTRO_SCREENS.length - 1, Math.max(0, index)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [open]);

  if (!open) return null;

  const goTo = (index) => {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ top: index * el.clientHeight, behavior: "smooth" });
  };

  return (
    <div data-bg={BACKGROUND} className={`bg-field ${BACKGROUND === "gingham" ? "gingham-field" : ""} fixed inset-0 z-50`}>
      <div
        ref={scrollerRef}
        className="h-[100dvh] w-full snap-y snap-mandatory overflow-y-auto overscroll-contain"
      >
        {INTRO_SCREENS.map((screen, i) => (
          <IntroScreen
            key={screen.id}
            screen={screen}
            onNext={() => goTo(i + 1)}
            onFinish={onFinish}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => onSkip?.(active + 1)}
        aria-label="Skip the intro"
        className="btn-bounce absolute right-4 top-4 z-10 -rotate-6 rounded-full px-3 py-1.5 font-hand text-[24px] leading-none text-tangerine-deep transition-transform hover:-translate-y-0.5 sm:right-6 sm:top-5 sm:text-[28px]"
      >
        <span className="relative inline-block">
          skip
          <svg
            aria-hidden="true"
            viewBox="0 0 60 10"
            className="absolute -bottom-2 left-0 h-2.5 w-full"
            fill="none"
          >
            <path d="M2 6 C 12 1, 22 9, 32 5 S 50 2, 58 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span aria-hidden="true"> ›</span>
      </button>

      <div className="pointer-events-none absolute right-2.5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2">
        {INTRO_SCREENS.map((screen, i) => (
          <span
            key={screen.id}
            className={cn(
              "w-1.5 rounded-full transition-all duration-300",
              i === active ? "h-4 bg-tangerine-deep" : "h-1.5 bg-cocoa/25",
            )}
          />
        ))}
      </div>
    </div>
  );
}