import { forwardRef, useId } from "react";
import { AlertCircle } from "lucide-react";

import { cn } from "../../lib/utils";

const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, endAdornment, className, id, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5
                       top-1/2 -translate-y-1/2
                       text-muted-foreground"
          />
        )}

        <input
          {...props}
          id={inputId}
          ref={ref}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          className={cn(
            "h-12 w-full rounded-xl border border-input-border",
            "bg-surface px-4 text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "transition-all duration-200",
            "focus:border-primary focus:outline-none",
            "focus:ring-4 focus:ring-primary/10",
            "disabled:opacity-50",
            Icon && "pl-11",
            endAdornment && "pr-12",
            error &&
              "border-destructive focus:border-destructive focus:ring-destructive/10",
            className,
          )}
        />

        {endAdornment && (
          <div
            className="absolute right-2 top-1/2
                       -translate-y-1/2"
          >
            {endAdornment}
          </div>
        )}
      </div>

      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="flex items-center gap-1.5
                     text-xs text-destructive"
        >
          <AlertCircle size={14} />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  );
});

export default Input;
