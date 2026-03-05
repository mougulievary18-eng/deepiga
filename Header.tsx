"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";

const navLinks = [
  { label: "Home", href: "/homepage" },
  { label: "Features", href: "/homepage#features" },
  { label: "How It Works", href: "/homepage#how-it-works" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/homepage") return pathname === "/homepage";
    if (href.includes("#")) return pathname === "/homepage";
    return pathname === href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-navy py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-2.5 group" aria-label="VaxCare home">
            <AppLogo
              size={36}
              iconName="ShieldCheckIcon"
              text="VaxCare"
              className="group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive(link.href)
                    ? "text-[#0B7B6B] bg-[#0B7B6B]/8"
                    : "text-[#4A5568] hover:text-[#0B7B6B] hover:bg-[#0B7B6B]/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/sign-up-login"
              className="px-4 py-2 text-sm font-semibold text-[#0F2744] hover:text-[#0B7B6B] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up-login"
              className="btn-primary text-sm px-5 py-2.5"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#0B7B6B]/8 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? "XMarkIcon" : "Bars3Icon"} size={22} className="text-[#0F2744]" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-navy-500/40 backdrop-blur-sm" />
        </div>
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[300px] bg-white shadow-float md:hidden transition-transform duration-500 ease-spring ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-earth-200">
            <AppLogo size={32} iconName="ShieldCheckIcon" text="VaxCare" />
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg hover:bg-earth-100 transition-colors"
              aria-label="Close menu"
            >
              <Icon name="XMarkIcon" size={20} className="text-earth-600" />
            </button>
          </div>

          <nav className="flex-1 p-6 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive(link.href)
                    ? "bg-[#0B7B6B]/8 text-[#0B7B6B]"
                    : "text-[#4A5568] hover:bg-earth-100 hover:text-[#0B7B6B]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="p-6 border-t border-earth-200 space-y-3">
            <Link
              href="/sign-up-login"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center btn-secondary"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up-login"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center btn-primary"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}