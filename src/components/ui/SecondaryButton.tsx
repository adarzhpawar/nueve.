import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const SecondaryButton = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="outline"
        className={cn(
          "bg-transparent border border-black text-black py-6 px-8 text-xs font-semibold uppercase tracking-[0.1em] rounded-none hover:bg-black/5 hover:-translate-y-1 transition-all duration-300 ease-out",
          className
        )}
        {...props}
      />
    );
  }
);
SecondaryButton.displayName = "SecondaryButton";
