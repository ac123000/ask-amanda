import FramedBox from "@/components/amanda/FramedBox";
import { PRICES, openCheckout } from "@/lib/amandaConfig";

export default function PurchaseBox() {
  return (
    <FramedBox title="Book a chat">
      <h3 className="font-heading text-[19px] leading-tight text-cocoa sm:text-[22px]">
        Let&rsquo;s start with a coffee chat
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-cocoa/80 sm:text-base">
        I only work with a few people at a time, so I can really be there for each of you! Our first 30 minutes is a
        little coffee chat to get to know each other and see if we click.
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-cocoa/80 sm:text-base">
        Not sure coaching will actually help you? Honestly, that&rsquo;s the worry I hear most, and it&rsquo;s exactly
        why the first one is short and small: 30 minutes is enough to find out.
      </p>

      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={() => openCheckout("firstChat")}
          className="btn-bounce flex w-full items-center justify-center gap-1.5 rounded-full bg-tangerine px-4 py-3 font-heading text-[15px] font-semibold text-cocoa shadow-[0_3px_0_hsl(var(--tangerine-deep))] hover:bg-[hsl(30_100%_66%)] sm:text-base"
        >
          <span>First chat · 30 min ·</span>
          <span className="text-cocoa/55 line-through">${PRICES.firstOriginal}</span>
          <span>${PRICES.first}</span>
        </button>

        <button
          type="button"
          onClick={() => openCheckout("followUp")}
          className="btn-bounce flex w-full items-center justify-center gap-1.5 rounded-full border border-tangerine-deep/50 bg-white px-4 py-3 font-heading text-[15px] font-semibold text-cocoa hover:border-tangerine-deep hover:bg-peach-soft/60 sm:text-base"
        >
          Follow-up session · 60 min · ${PRICES.followUp}
        </button>
      </div>

      <p className="mt-2 text-[11.5px] leading-snug text-warm-gray">
        First-time discount, usually ${PRICES.firstOriginal}. Your first chat comes first, follow-ups are 60 minutes.
      </p>

      <div className="mt-4 rounded-xl bg-peach-soft/60 p-3.5">
        <p className="font-heading text-[14px] font-semibold text-cocoa">How pay-as-you-go works</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-cocoa/80">
          No packages, no commitment. After our first chat, sessions are 60 minutes, and you just book when you need
          me! When we chat, I&rsquo;ll find a time that works for you. Once we&rsquo;ve got it, hop back here and book.
          See you soon!
        </p>
      </div>

      <p className="mt-3 text-[11px] leading-snug text-warm-gray">
        Paying is handled by Stripe, so your card details never touch this page. No refund if the first chat isn&rsquo;t
        a fit.
      </p>
    </FramedBox>
  );
}