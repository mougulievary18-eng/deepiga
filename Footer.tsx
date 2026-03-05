import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";

const footerLinks = [
  { label: "Home", href: "/homepage" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Sign Up", href: "/sign-up-login" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const socialLinks = [
  { icon: "GlobeAltIcon", href: "#", label: "Website" },
];

export default function Footer() {
  return (
    <footer className="border-t border-earth-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Pattern 5 - Notion Compact */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/homepage" aria-label="VaxCare home">
            <AppLogo size={32} iconName="ShieldCheckIcon" text="VaxCare" />
          </Link>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer navigation">
            {footerLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="text-sm font-medium text-[#7A8A99] hover:text-[#0B7B6B] transition-colors"
              >
                {link?.label}
              </Link>
            ))}
            <span className="text-earth-300 hidden md:inline">·</span>
            {legalLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="text-sm font-medium text-[#7A8A99] hover:text-[#0B7B6B] transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Right: Social + Copyright */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="VaxCare on Twitter"
              className="w-8 h-8 rounded-full border border-earth-200 flex items-center justify-center text-[#7A8A99] hover:text-[#0B7B6B] hover:border-[#0B7B6B]/30 transition-all"
            >
              <Icon name="GlobeAltIcon" size={14} />
            </a>
            <span className="text-xs font-medium text-[#A8A09A]">
              © 2026 VaxCare Health Systems Pvt. Ltd.
            </span>
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="mt-6 text-xs text-earth-400 text-center md:text-left">
          Protecting India's children, one vaccination at a time. · Made with ♥ in Chennai, Tamil Nadu
        </p>
      </div>
    </footer>
  );
}