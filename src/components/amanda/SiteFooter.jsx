import { Heart } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="mt-6 flex flex-col items-center gap-2.5 pb-1 text-center">
      <span className="inline-flex items-center gap-1.5 rounded-[5px] border-2 border-cocoa/70 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cocoa">
        <Heart className="h-3 w-3 shrink-0 text-tangerine" strokeWidth={2.5} aria-hidden="true" />
        Amanda, your early career BFF
      </span>
      <p className="max-w-[320px] text-[11px] leading-snug text-warm-gray">
        &copy; 2026 Amanda · Chats may be reviewed to keep improving the bot.
      </p>
    </footer>
  );
}
