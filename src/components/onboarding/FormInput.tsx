import type { ChangeEvent, ReactNode } from "react";

interface FormInputProps {
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string;
  maxLength?: number;
  endAdornment?: ReactNode;
}

export function FormInput({
  value,
  type = "text",
  placeholder,
  onChange,
  error,
  helperText,
  maxLength,
  endAdornment,
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          className={`w-full rounded-xl border px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:outline-none focus:ring-2 ${
            endAdornment ? "pr-12" : ""
          } ${
            error
              ? "border-red-300 focus:ring-red-200"
              : "border-black/10 focus:border-landing-gold focus:ring-landing-gold/20"
          }`}
          maxLength={maxLength}
          onChange={onChange}
          placeholder={placeholder}
          type={type}
          value={value}
        />
        {endAdornment && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {endAdornment}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-black/40">{helperText}</p>
      )}
    </div>
  );
}
