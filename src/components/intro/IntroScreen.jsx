import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";

export default function IntroScreen({ screen, onNext, onFinish }) {
  const ref = useRef(null);
  const active = useInView(ref, 0.4);
  const [before, highlighted, after] = screen.headlineParts;
  const isLast = Boolean(screen.cta);

  return (
    <section
      ref={ref}
      className="flex h-[100dvh] w-full snap-start snap-always flex-col items-center justify-center px-6 py-8"
    >
      <div className="w-full max-w-[460px] text-center">
        {screen.point ? (
          <div
            className={cn(
              "mb-5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-warm-gray",
              active && "rise-in",
            )}
          >
            <span>Why choose Amanda?</span>
            <span>{screen.point} / 5</span>
          </div>
        ) : null}

        <div
          className={cn("mx-auto mb-4 flex justify-center", active && "rise-in")}
          style={{ animationDelay: "60ms" }}
        >
          <Image
            src={screen.image}
            alt="Line drawing of Amanda"
            fittingType="fit"
            className={cn("line-art w-auto", screen.point ? "h-[104px] sm:h-[136px]" : "h-[124px] sm:h-[168px]")}
          />
        </div>

        <h2
          className={cn(
            "font-heading text-cocoa",
            screen.point ? "text-[26px] leading-[1.22] sm:text-[36px]" : "text-[25px] leading-[1.28] sm:text-[34px]",
            active && "rise-in",
          )}
          style={{ animationDelay: "120ms" }}
        >
          {before}
          {highlighted ? <span className={cn("marker", active && "marker-draw")}>{highlighted}</span> : null}
          {after}
        </h2>

        {screen.body ? (
          <p
            className={cn(
              "mx-auto mt-3 max-w-[400px] text-[15.5px] leading-[1.65] text-cocoa/80 sm:text-[17px]",
              active && "rise-in",
            )}
            style={{ animationDelay: "220ms" }}
          >
            {screen.body}
          </p>
        ) : null}

        {screen.note ? (
          <p
            className={cn("mt-3 font-hand text-[21px] text-tangerine-deep", active && "rise-in")}
            style={{ animationDelay: "260ms" }}
          >
            {screen.note}
          </p>
        ) : null}

        {isLast ? (
          <button
            type="button"
            onClick={onFinish}
            className={cn(
              "btn-bounce mt-7 inline-flex items-center gap-2 rounded-full bg-tangerine px-6 py-3 font-heading text-[15px] font-semibold text-cocoa shadow-[0_3px_0_hsl(var(--tangerine-deep))]",
              active && "rise-in",
            )}
            style={{ animationDelay: "300ms" }}
          >
            {screen.cta}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next"
            className={cn(
              "btn-bounce mx-auto mt-7 flex h-10 w-10 items-center justify-center rounded-full border border-tangerine-deep/40 bg-white text-tangerine-deep",
              active && "rise-in",
            )}
            style={{ animationDelay: "300ms" }}
          >
            <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
          </button>
        )}
      </div>
    </section>
  );
}