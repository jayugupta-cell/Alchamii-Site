
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      className={`min-h-12 w-full rounded-sm border border-[#8ADBE7] bg-[#F4FBFC] px-3 text-sm text-[#172E50] outline-none placeholder:text-[#83B2BE] transition-colors focus:border-[#087F91] focus:ring-2 focus:ring-[#13B9C5]/15 disabled:opacity-60 ${className}`}
    />
  );
}
