
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type NavLink = {
  label: string;
  href: string;
};

type NavColumn = {
  heading: string;
  links: NavLink[];
};

type NavSectionProps = {
  label: string;
  columns: NavColumn[];
  footerText?: string;
  layout?: "wide" | "compact";
  isOpen: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
};

function NavSection({
  label,
  columns,
  footerText = "Alchamii Chartered Accountants",
  layout = "wide",
  isOpen,
  onToggle,
  onNavigate,
}: NavSectionProps) {
  return (
    <details
      open={isOpen}
      className={`nav-mega nav-mega--${layout}`}
    >
      {/* Navigation Trigger */}

      <summary
        className="nav-trigger"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
      >
        <span>{label}</span>

        <ChevronDown
          size={14}
          strokeWidth={1.7}
          className="nav-trigger-icon"
        />
      </summary>

      {/* Dropdown Panel */}

      <div className="nav-mega-panel">
        <div className="nav-mega-content">

          {/* Dropdown Columns */}

          <div className="nav-mega-columns">
            {columns.map((column) => (
              <div
                key={column.heading}
                className="nav-mega-column"
              >
                <h3 className="nav-mega-heading">
                  {column.heading}
                </h3>

                <ul className="nav-mega-links">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onNavigate}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Dropdown Footer */}

          <div className="nav-mega-footer">
            {footerText}
          </div>

        </div>
      </div>
    </details>
  );
}

export default NavSection;
