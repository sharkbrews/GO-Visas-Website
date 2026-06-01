import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Shield,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img src="/logo.svg" alt="GO VISAS" className="h-12 mb-5 brightness-0 invert" />
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Your trusted UK-based visa agency. We make the visa application process simple, fast, and stress-free for over 50+ destinations worldwide.
            </p>
            <div className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-[var(--radius-lg)] w-fit">
              <Shield className="w-5 h-5 text-brand-red" />
              <span className="text-xs font-semibold text-white/90">IAA Regulated</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white/50">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Our Services", href: "/services" },
                { label: "Destinations", href: "/destinations" },
                { label: "How It Works", href: "/how-it-works" },
                { label: "About Us", href: "/about" },
                { label: "Track Application", href: "/track" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-brand-red-light transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visa Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white/50">Visa Services</h4>
            <ul className="space-y-3">
              {[
                "Tourist Visa",
                "Business Visa",
                "Student Visa",
                "Family Visa",
                "Medical Visa",
                "Transit Visa",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href={`/services/${service.toLowerCase().replace(" ", "-")}`}
                    className="text-white/70 hover:text-brand-red-light transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white/50">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-red-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white/90 font-medium">+44 20 1234 5678</p>
                  <p className="text-xs text-white/50">Mon–Fri 9am–6pm GMT</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="https://wa.me/442012345678?text=Hello, I need help with my visa application"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/90 font-medium hover:text-green-400 transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                  <p className="text-xs text-white/50">Quick responses</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-red-light mt-0.5 flex-shrink-0" />
                <a href="mailto:support@govisas.co.uk" className="text-sm text-white/90 hover:text-brand-red-light transition-colors">
                  support@govisas.co.uk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-red-light mt-0.5 flex-shrink-0" />
                <p className="text-sm text-white/70">
                  123 Visa Street<br />
                  London, United Kingdom
                </p>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { label: "FB", href: "#", name: "Facebook" },
                { label: "IG", href: "#", name: "Instagram" },
                { label: "X", href: "#", name: "Twitter" },
                { label: "IN", href: "#", name: "LinkedIn" },
                { label: "YT", href: "#", name: "YouTube" },
              ].map(({ label, href, name }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors text-xs font-bold text-white/70 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} GO VISAS. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Cookie Policy", href: "/cookies" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-white/50 hover:text-white/80 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
