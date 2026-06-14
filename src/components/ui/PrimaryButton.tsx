import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const PrimaryButton = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          "bg-black text-white py-6 px-8 text-xs font-semibold uppercase tracking-[0.1em] rounded-none hover:bg-black/90 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out",
          className
        )}
        {...props}
      />
    );
  }
);
PrimaryButton.displayName = "PrimaryButton";
