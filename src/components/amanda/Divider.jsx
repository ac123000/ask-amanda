import { Sun } from "lucide-react";

export default function Divider() {
  return (
    <div className="flex items-center justify-center gap-2.5 py-1" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Sun
          key={i}
          className={i % 2 === 0 ? "h-3 w-3 text-tangerine" : "h-2 w-2 text-tangerine-deep/50"}
          strokeWidth={2.5}
        />
      ))}
    </div>
  );
}