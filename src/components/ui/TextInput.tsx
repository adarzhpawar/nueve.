import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, label, error, required, id, placeholder, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="relative pt-6 w-full">
        <input
          id={inputId}
          ref={ref}
          placeholder={placeholder || " "}
          className={cn(
            "peer w-full border-0 border-b border-border bg-transparent py-2 text-text-primary text-lg font-sans focus:border-primary focus:ring-0 placeholder-transparent transition-colors outline-none",
            error && "border-error focus:border-error",
            className
          )}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-0 top-0 text-[10px] font-semibold tracking-[0.1em] text-text-primary transition-all uppercase pointer-events-none",
            "peer-placeholder-shown:top-8 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-text-muted",
            "peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.1em] peer-focus:text-text-primary",
            error && "text-error peer-focus:text-error"
          )}
        >
          {label} {required && <span className="text-error">*</span>}
        </label>
        {error && <span className="text-xs text-error absolute -bottom-5 left-0">{error}</span>}
      </div>
    );
  }
);
TextInput.displayName = "TextInput";
