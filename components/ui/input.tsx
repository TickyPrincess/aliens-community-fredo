import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10 w-full rounded-md border border-border bg-mutedPanel px-3 py-2 text-sm text-text placeholder:text-subtext focus:outline-none focus:ring-1 focus:ring-accent",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
