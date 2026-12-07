"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import IconInfo from "./Iconinfo";

import { MapPin, Mail, Phone, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import Button from "../Components/ui/Button";
import NavSection from "./NavSection";
import MobileNav from "./MobileNav";

import {
  accountingColumns,
  advisoryColumns,
  auditColumns,
  freeZoneColumns,
  taxColumns,
} from "@/data/navigation";

function Navbar() {
  // Currently active dropdown
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Refs
  const navbarRef = useRef<HTMLElement>(null);
  const topHeaderRef = useRef<HTMLDivElement>(null);
  const mainHeaderRef = useRef<HTMLDivElement>(null);

  // Toggle dropdown
  const toggleMenu = (menu: string) => {
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  // Close dropdown after navigation
  const closeMenu = () => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  };

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Scroll effect: top header scrolls away, main header sticks with blur
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const wrapper = navbarRef.current;
    const topHeader = topHeaderRef.current;
    const mainHeader = mainHeaderRef.current;
    if (!wrapper || !topHeader || !mainHeader) return;

    let st: ScrollTrigger | undefined;
    let tl: gsap.core.Timeline | undefined;

    const setup = () => {
      st?.kill();
      tl?.kill();

      // Sticky offset = top header height, so only the main header stays pinned
      const topH = topHeader.offsetHeight;
      wrapper.style.top = `-${topH}px`;

      tl = gsap.timeline({ paused: true });
      tl.to(mainHeader, {
        backgroundColor: "rgba(247, 247, 245, 0.8)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        boxShadow: "0 4px 20px rgba(23, 46, 80, 0.08)",
        paddingTop: 8,
        paddingBottom: 8,
        duration: 0.3,
        ease: "power2.out",
      });

      st = ScrollTrigger.create({
        start: topH, // once the top header is fully scrolled away
        end: "max",
        onToggle: (self) => (self.isActive ? tl!.play() : tl!.reverse()),
      });
    };

    setup();
    window.addEventListener("resize", setup);

    return () => {
      window.removeEventListener("resize", setup);
      st?.kill();
      tl?.kill();
    };
  }, []);

  return (
    <header className="header-wrapper sticky z-50" ref={navbarRef}>
      {/* =================================
          TOP HEADER
      ================================= */}

      <div
        ref={topHeaderRef}
        className="top-header py-2 px-6 md:px-12 lg:px-30 bg-ink flex justify-between"
      >
        {/* FTA Information */}

        <div className="Fta-info hidden md:flex justify-start">
          <span className="font-light text-xs text-white">
            FTA Tax Agency · TAN 30004113
          </span>
        </div>

        {/* Contact Information */}

        <div className="info-box flex justify-end gap-4 w-full md:w-auto">
          {/* Location - Desktop */}

          <div className="hidden lg:flex">
            <IconInfo icon={<MapPin size={16} />}>Tamani Art offices
9th Floor 
Office No. 965D
Business Bay 
Dubai (UAE)</IconInfo>
          </div>

          {/* Email - Tablet and Desktop */}

          <div className="hidden md:flex">
            <IconInfo icon={<Mail size={16} />}>Info@thealchamii.com</IconInfo>
          </div>

          {/* Phone - All Devices */}

          <div className="flex">
            <IconInfo icon={<Phone size={16} />}>+971 589933678</IconInfo>
          </div>
        </div>
      </div>

      {/* =================================
          MAIN HEADER
      ================================= */}

      <div
        ref={mainHeaderRef}
        className="main-header relative bg-paper px-6 py-4 md:px-12 lg:px-30 flex justify-between items-center"
      >
        {/* Logo */}

        <div className="logo-section flex justify-start shrink-0">
          <Link href="/" onClick={closeMenu}>
            <Image
              className="-ml-4"
              src="/logo/logo.svg"
              alt="Alchamii Logo"
              width={220}
              height={120}
              priority
            />
          </Link>
        </div>

        {/* =================================
            DESKTOP NAVIGATION
        ================================= */}

        <div className="justify-end items-center gap-5 flex">
          <nav
            aria-label="Main navigation"
            className="navigation-menu-container hidden xl:flex justify-end items-center gap-4"
          >
            {/* About */}

            <Link
              href="/about"
              className="nav-link"
              style={{ fontWeight: 500 }}
              onClick={closeMenu}
            >
              About
            </Link>

            {/* Audit Dropdown */}

            <NavSection
              label="Audit"
              columns={auditColumns}
              layout="wide"
              isOpen={activeMenu === "audit"}
              onToggle={() => toggleMenu("audit")}
              onNavigate={closeMenu}
            />

            {/* Accounting Dropdown */}

            <NavSection
              label="Accounting"
              columns={accountingColumns}
              layout="compact"
              isOpen={activeMenu === "accounting"}
              onToggle={() => toggleMenu("accounting")}
              onNavigate={closeMenu}
            />

            {/* Tax Dropdown */}

            <NavSection
              label="Tax"
              columns={taxColumns}
              layout="wide"
              isOpen={activeMenu === "tax"}
              onToggle={() => toggleMenu("tax")}
              onNavigate={closeMenu}
            />

            {/* Advisory Dropdown */}

            <NavSection
              label="Advisory"
              columns={advisoryColumns}
              layout="compact"
              isOpen={activeMenu === "advisory"}
              onToggle={() => toggleMenu("advisory")}
              onNavigate={closeMenu}
            />

            {/* Free Zone Dropdown */}

            <NavSection
              label="Free Zone"
              columns={freeZoneColumns}
              layout="wide"
              isOpen={activeMenu === "free zone"}
              onToggle={() => toggleMenu("free zone")}
              onNavigate={closeMenu}
            />

            {/* Insights */}

            <Link
              href="/blog"
              className="nav-link"
              style={{ fontWeight: 500 }}
              onClick={closeMenu}
            >
              Insights
            </Link>
          </nav>

          {/* =================================
              CTA BUTTON
          ================================= */}

          <div className="cta-section hidden lg:flex items-center justify-end">
            <Button variant="primary" href="/contact">
              Request a proposal
            </Button>
          </div>

          {/* Mobile menu toggle */}

          <button
            type="button"
            className="mobile-menu-button xl:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileMenuOpen((current) => !current);
              setActiveMenu(null);
            }}
          >
            {mobileMenuOpen ? (
              <X size={24} strokeWidth={1.7} />
            ) : (
              <Menu size={24} strokeWidth={1.7} />
            )}
          </button>
        </div>

        {/* Mobile navigation */}

        {mobileMenuOpen && (
          <div id="mobile-navigation" className="mobile-navigation-wrapper">
            <MobileNav
              auditColumns={auditColumns}
              accountingColumns={accountingColumns}
              taxColumns={taxColumns}
              advisoryColumns={advisoryColumns}
              freeZoneColumns={freeZoneColumns}
              onClose={closeMenu}
            />
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
