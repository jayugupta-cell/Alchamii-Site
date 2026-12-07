
import React, { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <span className="eyebrow-line w-10 h-0.5 bg-pink shrink-0" />

      <span className="eyebrow-text text-pink text-sm font-bold tracking-[0.15em] uppercase leading-none">
        {children}
      </span>
    </div>
  );
}

export default Eyebrow;
