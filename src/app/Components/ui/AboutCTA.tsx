
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type AboutCTAProps = {
  text: string;
  href: string;
  className?: string;
};

export default function AboutCTA({
  text,
  href,
  className = "",
}: AboutCTAProps) {
  return (
    <div className="link-section mt-8">
      <Link
        href={href}
        className={`group inline-flex items-center gap-3 font-semibold text-ink ${className}`}
      >
        <span className="relative">
          {text}

          <span className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition-all duration-300">
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </span>
      </Link>
    </div>
  );
}
