import { cn } from "@/lib/utils";

export default function FramedBox({ title, right, children, className, bodyClassName }) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-cocoa/20 bg-white shadow-[0_3px_0_hsl(var(--cocoa)/0.06)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-cocoa/15 bg-peach px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-cocoa/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-cocoa/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-cocoa/30" />
          </span>
          <h2 className="font-heading text-[15px] font-semibold tracking-tight text-cocoa sm:text-base">{title}</h2>
        </div>
        {right}
      </div>
      <div className={cn("p-3.5 sm:p-5", bodyClassName)}>{children}</div>
    </section>
  );
}