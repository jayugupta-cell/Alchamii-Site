
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  SiLinkerd,
  SiFacebook,
  SiInstagram,
  SiYoutube,
} from "@icons-pack/react-simple-icons";

import {
  auditColumns,
  accountingColumns,
  taxColumns,
  advisoryColumns,
  freeZoneColumns,
} from "@/data/navigation";

// SERVICES
const serviceLinks = [
  ...auditColumns,
  ...accountingColumns,
  ...taxColumns,
  ...advisoryColumns,
]
  .flatMap((column) => column.links)
  .filter((link) => !link.label.toLowerCase().includes("view all"))
  .filter(
    (link, index, array) =>
      array.findIndex((item) => item.href === link.href) === index
  )
  .slice(0, 8);

// FREE ZONES
const freeZoneLinks = freeZoneColumns
  .flatMap((column) => column.links)
  .filter(
    (link, index, array) =>
      array.findIndex((item) => item.href === link.href) === index
  )
  .filter((link) => !link.label.toLowerCase().includes("view all"))
  .slice(0, 8);

// COMPANY
const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Global presence", href: "/global-presence" },
  { label: "FAQs", href: "/faqs" },
  { label: "Guides & downloads", href: "/guides" },
  { label: "Insights", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

// SOCIAL LINKS
// Replace # with your actual social profile URLs.
const socialLinks = [
  { label: "LinkedIn", href: "#", Icon: SiLinkerd },
  { label: "Facebook", href: "#", Icon: SiFacebook },
  { label: "Instagram", href: "#", Icon: SiInstagram },
  { label: "YouTube", href: "#", Icon: SiYoutube },
];

// ASSOCIATE OFFICES
// Add only verified office locations.
const offices = [
  {
    country: "United Arab Emirates",
    city: "Dubai",
    company: "Alchamii Chartered Accountants",
    address: "Business Bay, Dubai, UAE",
  },
];

function Footer() {
  return (
    <footer className="site-footer px-8 md:px-12 lg:px-30 pt-10 pb-6  lg:pt-24 lg:pb-8">

      {/* MAIN FOOTER */}
      <div className="footer-container footer-main">

        {/* BRAND COLUMN */}
        <div className="footer-brand">

          <Link href="/" className="footer-logo">
            <Image
              src="/logo/logo.svg"
              alt="Alchamii Chartered Accountants"
              width={230}
              height={90}
            />
          </Link>

          <p className="footer-description">
            The Alchamii Auditing of Accounts LLC is an independent private accounting, auditing and tax consultancy firm based in Dubai, UAE. We are not a government entity and are not affiliated with any government authority.
          </p>

          <div className="footer-contact">
            <a href="mailto:info@alchamii.com">
              jayesshguptaa@thealchamii.com
            </a>

            <a href="tel:+97144518600">
              +971 55 809 7727
            </a>
          </div>

          {/* SOCIAL MEDIA */}
          <div className="footer-socials">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href !== "#" ? "_blank" : undefined}
                rel={
                  href !== "#"
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3 className="footer-heading">Services</h3>

          <ul>
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/services" className="footer-view-all">
            All services <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* FREE ZONES */}
        <div className="footer-column">
          <h3 className="footer-heading">Free Zones</h3>

          <ul>
            {freeZoneLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COMPANY */}
        <div className="footer-column">
          <h3 className="footer-heading">Company</h3>

          <ul>
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* ASSOCIATE OFFICES */}
      <div className="footer-container footer-offices">

        <h3 className="footer-section-title">
          Associate Offices
        </h3>

        <div className="footer-offices-grid">
          {offices.map((office) => (
            <div
              className="footer-office"
              key={office.city}
            >
              <span className="footer-office-country">
                {office.country}
              </span>

              <h4>{office.city}</h4>

              <p>{office.company}</p>

              <p>{office.address}</p>
            </div>
          ))}
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-container footer-bottom">

        <p>
          © {new Date().getFullYear()} Alchamii Chartered Accountants.
          All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
