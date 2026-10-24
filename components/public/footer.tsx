import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-800">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Section (8 Columns): Top navigation columns + Bottom wide World Monuments Vector */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            {/* Top Navigation Columns: Brand, Quick Links, Visa Services */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Column 1: Brand & Identity */}
              <div className="space-y-4">
                <Link href="/" className="inline-block group">
                  <img
                    src="/logo.svg"
                    alt="GO VISAS"
                    className="h-12 w-auto transition-transform group-hover:scale-105"
                  />
                </Link>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your trusted UK-based visa agency. We provide professional, reliable visa applications and consular support for 50+ destinations worldwide.
                </p>
                <div className="pt-2">
                  <span className="inline-block text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                    Go Visas Ltd &bull; London, UK
                  </span>
                </div>
              </div>

              {/* Column 2: Quick Links */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-brand-navy">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Our Services", href: "/services" },
                    { label: "Popular Destinations", href: "/destinations" },
                    { label: "How It Works", href: "/how-it-works" },
                    { label: "About Us", href: "/about" },
                    { label: "Track Application", href: "/track" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-gray-600 hover:text-brand-red transition-all duration-200 text-sm inline-flex items-center gap-1.5 group font-medium hover:translate-x-1"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: All 9 Visa Services */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-brand-navy">
                  Visa Services
                </h4>
                <ul className="space-y-2.5">
                  {[
                    { label: "Tourist Visa", href: "/services/tourist-visa" },
                    { label: "Business Visa", href: "/services/business-visa" },
                    { label: "Student Visa", href: "/services/student-visa" },
                    { label: "Passport Services", href: "/services/passport-services" },
                    { label: "OCI Services", href: "/services/oci-services" },
                    { label: "Counsellor Services", href: "/services/counsellor-services" },
                    { label: "Family Visit Visa", href: "/services/family-visa" },
                    { label: "Medical Visa", href: "/services/medical-visa" },
                    { label: "Transit Visa", href: "/services/transit-visa" },
                  ].map((service) => (
                    <li key={service.label}>
                      <Link
                        href={service.href}
                        className="text-gray-600 hover:text-brand-red transition-all duration-200 text-sm inline-flex items-center gap-1.5 group font-medium hover:translate-x-1"
                      >
                        <span>{service.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-red opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom: World Monuments Vector touching bottom baseline */}
            <div className="mt-auto pt-6 flex items-end">
              <div className="w-full max-w-[750px]">
                <img
                  src="/assets/footer-monuments.svg"
                  alt="World Monuments Vector Illustration"
                  className="w-full h-auto object-contain select-none pointer-events-none block -mb-px"
                />
              </div>
            </div>
          </div>

          {/* Right Section (4 Columns): Contact Details Card */}
          <div className="lg:col-span-4 pb-12 sm:pb-16">
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-brand-navy">
              Contact Us
            </h4>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
              <div>
                <p className="text-sm font-bold text-brand-navy">Go Visas Ltd</p>
                <p className="text-xs text-gray-500">Fast & Direct Visa Support</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-gray-200">
                <a
                  href="tel:+447393900037"
                  className="flex items-center gap-3 text-gray-700 hover:text-brand-navy transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-navy/10 flex items-center justify-center shrink-0 group-hover:bg-brand-navy group-hover:text-white transition-colors text-brand-navy">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 group-hover:text-brand-red transition-colors">
                      (+44) 07393900037
                    </p>
                    <p className="text-[10px] text-gray-500">Mon–Sat 9am–6pm GMT</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/447393900037?text=Hello%20GO%20VISAS%2C%20I%20would%20like%20to%20inquire%20about%20a%20visa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-emerald-700 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                      WhatsApp Support
                    </p>
                    <p className="text-[10px] text-emerald-600 font-medium">Quick direct answers</p>
                  </div>
                </a>

                <a
                  href="mailto:office@govisas.co.uk"
                  className="flex items-center gap-3 text-gray-700 hover:text-brand-red transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-gray-900 group-hover:text-brand-red transition-colors truncate">
                    office@govisas.co.uk
                  </span>
                </a>

                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-lg bg-brand-navy/10 text-brand-navy flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-bold text-gray-900 leading-none">
                    London, UK
                  </p>
                </div>
              </div>

              {/* Social Icons: Facebook and Instagram in Brand Dark Navy */}
              <div className="pt-3 border-t border-gray-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                  Follow Us
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-xl bg-[#002868]/5 border border-[#002868]/20 text-[#002868] hover:bg-[#002868] hover:border-[#002868] hover:text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer group"
                  >
                    <svg className="w-4 h-4 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-xl bg-[#002868]/5 border border-[#002868]/20 text-[#002868] hover:bg-[#002868] hover:border-[#002868] hover:text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer group"
                  >
                    <svg className="w-4 h-4 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-gray-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500 font-medium">
              &copy; {new Date().getFullYear()} GO VISAS LTD. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Cancellation Policy", href: "/cancellation-policy" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-gray-500 hover:text-brand-navy font-medium transition-colors"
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
