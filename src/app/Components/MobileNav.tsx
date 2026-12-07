
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowUpRight } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

type NavColumn = {
  heading: string;
  links: NavLink[];
};

type MobileNavProps = {
  auditColumns: NavColumn[];
  accountingColumns: NavColumn[];
  taxColumns: NavColumn[];
  advisoryColumns: NavColumn[];
  freeZoneColumns: NavColumn[];
  onClose: () => void;
};

function MobileNav({
  auditColumns,
  accountingColumns,
  taxColumns,
  advisoryColumns,
  freeZoneColumns,
  onClose,
}: MobileNavProps) {

  // Only one accordion can be open at a time
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setActiveSection((current) =>
      current === section ? null : section
    );
  };

  const sections = [
    { id: "audit", label: "Audit", columns: auditColumns },
    { id: "accounting", label: "Accounting", columns: accountingColumns },
    { id: "tax", label: "Tax", columns: taxColumns },
    { id: "advisory", label: "Advisory", columns: advisoryColumns },
    { id: "freezones", label: "Free Zones", columns: freeZoneColumns },
  ];

  return (
    <nav className="mobile-nav-panel">

      {/* ABOUT */}

      <Link
        href="/about"
        className="mobile-nav-link"
        onClick={onClose}
      >
        About
      </Link>

      {/* ACCORDION SECTIONS */}

      <div className="mobile-nav-sections">

        {sections.map((section) => {
          const isOpen = activeSection === section.id;

          return (
            <section
              key={section.id}
              className={`mobile-nav-section ${
                isOpen ? "is-open" : ""
              }`}
            >

              {/* SECTION TRIGGER */}

              <button
                type="button"
                className="mobile-nav-trigger"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                aria-controls={`mobile-${section.id}`}
              >
                <span>{section.label}</span>

                <ChevronDown
                  size={17}
                  strokeWidth={1.6}
                  className="mobile-nav-chevron"
                />
              </button>

              {/* DROPDOWN CONTENT */}

              {isOpen && (
                <div
                  id={`mobile-${section.id}`}
                  className="mobile-nav-accordion-content"
                >

                  {section.columns.map((column, index) => (
                    <div
                      className="mobile-nav-column"
                      key={`${section.id}-${index}`}
                    >

                      <h3 className="mobile-nav-heading">
                        {column.heading}
                      </h3>

                      <ul className="mobile-nav-links">

                        {column.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={onClose}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}

                      </ul>

                    </div>
                  ))}

                </div>
              )}

            </section>
          );
        })}

      </div>

      {/* INSIGHTS */}

      <Link
        href="/blog"
        className="mobile-nav-link"
        onClick={onClose}
      >
        Insights
      </Link>

      {/* CTA */}

      <div className="mobile-nav-cta">
        <Link href="/contact" onClick={onClose}>
          <span>Request a proposal</span>
          <ArrowUpRight size={17} />
        </Link>
      </div>

    </nav>
  );
}

export default MobileNav;
