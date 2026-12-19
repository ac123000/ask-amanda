import { Image } from "@/components/ui/image";
import { AMANDA } from "@/lib/amandaImages";

export default function SiteHeader({ onOpenWhy }) {
  return (
    <header className="flex items-start justify-between gap-2 pt-8">
      <h1 className="font-heading text-[23px] leading-[1.12] tracking-tight text-cocoa sm:text-[30px]">
        Amanda,
        <br />
        <span className="text-tangerine-deep">your early career BFF</span>
      </h1>

      <button
        type="button"
        onClick={onOpenWhy}
        className="btn-bounce relative mt-1 shrink-0 rounded-full border border-tangerine-deep/60 bg-peach px-3 py-1.5 font-heading text-[12px] font-semibold text-cocoa shadow-[0_2px_0_hsl(var(--tangerine-deep)/0.35)] hover:bg-peach-soft sm:px-4 sm:text-sm"
      >
        <Image
          src={AMANDA.peek}
          alt=""
          fittingType="fit"
          className="pointer-events-none absolute -top-[34px] left-1/2 h-11 w-11 -translate-x-1/2 line-art"
        />
        Why Amanda?
      </button>
    </header>
  );
}