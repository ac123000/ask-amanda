import * as React from "react";
import { cn } from "@/lib/utils";

// Plain <img> replacement for the Base44 image component.
// fittingType "fit" = show the whole image, "fill" = crop to fill the box.
export const Image = React.forwardRef(({ fittingType = "fill", className, loading = "lazy", onError, ...props }, ref) => (
  <img
    ref={ref}
    loading={loading}
    decoding="async"
    className={cn(fittingType === "fit" ? "object-contain" : "object-cover", className)}
    onError={(e) => {
      e.currentTarget.style.visibility = "hidden";
      onError?.(e);
    }}
    {...props}
  />
));
Image.displayName = "Image";
