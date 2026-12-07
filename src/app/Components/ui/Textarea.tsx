
import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function Textarea({
  className = "",
  ...props
}: TextareaProps) {
  return (
    <textarea
      {...props}
      className={`min-h-28 w-full resize-y rounded-sm border border-[#8ADBE7] bg-[#F4FBFC] px-3 py-3 text-sm text-[#172E50] outline-none placeholder:text-[#83B2BE] transition-colors focus:border-[#087F91] focus:ring-2 focus:ring-[#13B9C5]/15 disabled:opacity-60 ${className}`}
    />
  );
}
