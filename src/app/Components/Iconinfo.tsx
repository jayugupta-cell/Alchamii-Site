
import type { ReactNode } from "react";

type IconInfoProps = {
  icon: ReactNode;
  children: ReactNode;
  href?: string;
};

function IconInfo({ icon, children, href }: IconInfoProps) {
  return (
    <a
      href={href || "#"}
      className="flex items-center gap-2 text-white text-xs"
    >
      <span className="text-pink">
        {icon}
      </span>

      <span className="text-white">{children}</span>
    </a>
  );
}

export default IconInfo;