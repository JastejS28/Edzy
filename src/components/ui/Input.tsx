import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, className = "", ...rest }: InputProps) {
  return (
    <label className="flex w-full flex-col gap-1.5">
      <span className="text-sm font-medium text-orange-900">{label}</span>
      <input
        className={`rounded-md border border-orange-200 px-3 py-2 text-sm outline-none ring-orange-400 transition focus:ring-2 ${className}`}
        {...rest}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
