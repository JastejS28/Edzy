import { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
}

export function Select({ label, error, className = "", children, ...rest }: SelectProps) {
  return (
    <label className="flex w-full flex-col gap-1.5">
      <span className="text-sm font-medium text-zinc-800">{label}</span>
      <select
        className={`rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-zinc-900 transition focus:ring-2 ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
