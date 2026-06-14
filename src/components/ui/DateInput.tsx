import * as React from "react";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";

export interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  ({ className, label, error, required, id, placeholder, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="relative pt-6 w-full">
        <input
          id={inputId}
          ref={ref}
          type="date"
          placeholder={placeholder || "mm/dd/yyyy"}
          className={cn(
            "peer w-full border-0 border-b border-border bg-transparent py-2 text-text-primary text-lg font-sans focus:border-primary focus:ring-0 placeholder-transparent transition-colors outline-none",
            "[&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:z-10",
            error && "border-error focus:border-error",
            className
          )}
          {...props}
        />
        <CalendarIcon className="absolute right-0 top-9 w-5 h-5 text-text-primary pointer-events-none" />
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
DateInput.displayName = "DateInput";
