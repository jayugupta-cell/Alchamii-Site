import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "inverse" | "link";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#496FB0] text-white border border-[#496FB0] hover:bg-[#172E50] hover:border-[#172E50]",

  secondary:
    "bg-white text-[#172E50] border border-[#D6DDE5] hover:border-[#496FB0] hover:text-[#496FB0]",

  inverse:
    "bg-white text-[#172E50] border border-white hover:bg-[#EDF1F6] hover:border-[#EDF1F6]",

  link:
    "bg-transparent text-[#172E50] border border-transparent hover:text-[#496FB0]",
};

function Button({
  children,
  variant = "primary",
  href,
  onClick,
  showArrow = true,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const styles = `
    group inline-flex items-center justify-between gap-5
    min-h-[36px] px-4.5 py-4
    rounded-[2px]
    font-[family-name:var(--font-manrope)]
    text-[14px] font-medium leading-none
    whitespace-nowrap
    shadow-[0_2px_5px_rgba(23,46,80,0.08)]
    hover:shadow-[0_3px_8px_rgba(23,46,80,0.13)]
    transition-all duration-200 ease-out
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-[#496FB0]
    disabled:cursor-not-allowed disabled:opacity-60
    ${variantStyles[variant]}
    ${className}
  `;

  const content = (
    <>
      <span className={variant === "primary" ? "text-white" : ""}>
        {children}
      </span>

      {showArrow && (
        <ArrowUpRight
          size={15}
          strokeWidth={1.7}
          className={`shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            variant === "primary" ? "text-white" : ""
          }`}
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
    >
      {content}
    </button>
  );
}

export default Button;