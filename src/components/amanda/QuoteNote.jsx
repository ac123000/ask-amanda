import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import FramedBox from "@/components/amanda/FramedBox";
import { AMANDA } from "@/lib/amandaImages";
import { QUOTES } from "@/lib/amandaQuotes";

export default function QuoteNote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * QUOTES.length));
  }, []);

  const quote = QUOTES[index] || QUOTES[0];

  return (
    <FramedBox title="Today's quote">
      <div className="flex items-center gap-2.5 sm:gap-4">
        <Image
          src={AMANDA.sitting}
          alt="Line drawing of Amanda sitting on an edge"
          fittingType="fit"
          className="h-[92px] w-[74px] shrink-0 line-art sm:h-[104px] sm:w-[84px]"
        />
        <div className="sway relative flex-1 rounded-2xl border border-tangerine-deep/30 bg-peach-soft px-3.5 py-2.5">
          <span
            className="absolute -left-[5px] top-6 h-2.5 w-2.5 rotate-45 border-b border-l border-tangerine-deep/30 bg-peach-soft"
            aria-hidden="true"
          />
          <p className="font-hand text-[21px] leading-[1.15] text-cocoa sm:text-[24px]">“{quote.text}”</p>
          {quote.who ? (
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-warm-gray">— {quote.who}</p>
          ) : null}
        </div>
      </div>
    </FramedBox>
  );
}