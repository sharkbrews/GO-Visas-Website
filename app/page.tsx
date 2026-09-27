"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import {
  Plane,
  Globe,
  FileText,
  Upload,
  CheckCircle,
  Shield,
  Clock,
  HeadphonesIcon,
  DollarSign,
  Star,
  ChevronRight,
  ChevronLeft,
  MapPin,
  ArrowRight,
  Search,
  Users,
  Award,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Heart,
  Stethoscope,
  ArrowRightLeft,
  Umbrella,
  Mail,
  Send,
  ChevronDown,
  Sparkles,
  Lock,
  Zap,
  Quote,
  BookOpen,
  Landmark,
  Building2,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";

// ─── Sample Data (will be DB-driven) ───

const destinations = [
  { name: "United States", flag: "🇺🇸", flagImage: "/images/flags/us.png", visa: "Tourist Visa", price: 149, slug: "united-states", image: "/images/destinations/usa.jpg" },
  { name: "Canada", flag: "🇨🇦", flagImage: "/images/flags/ca.png", visa: "Tourist Visa", price: 129, slug: "canada", image: "/images/destinations/canada.jpg" },
  { name: "Australia", flag: "🇦🇺", flagImage: "/images/flags/au.png", visa: "Tourist Visa", price: 169, slug: "australia", image: "/images/destinations/australia.jpg" },
  { name: "UAE", flag: "🇦🇪", flagImage: "/images/flags/ae.png", visa: "Tourist Visa", price: 89, slug: "uae", image: "/images/destinations/uae.jpg" },
  { name: "Japan", flag: "🇯🇵", flagImage: "/images/flags/jp.png", visa: "Tourist Visa", price: 139, slug: "japan", image: "/images/destinations/japan.jpg" },
  { name: "India", flag: "🇮🇳", flagImage: "/images/flags/in.png", visa: "Tourist Visa", price: 79, slug: "india", image: "/images/destinations/india.jpg" },
];

const visaTypes = [
  {
    name: "Tourist Visa",
    icon: Umbrella,
    tag: "Popular",
    description: "For holidaymakers, vacation tours, and visiting friends or family abroad with fast embassy clearances.",
    slug: "tourist-visa",
  },
  {
    name: "Business Visa",
    icon: Briefcase,
    tag: "Corporate",
    description: "Fast-track corporate visas for investor meetings, conferences, commercial ventures, and business trips.",
    slug: "business-visa",
  },
  {
    name: "Student Visa",
    icon: GraduationCap,
    tag: "Academic",
    description: "Comprehensive assistance for university admissions, study permits, CAS checks, and student visas.",
    slug: "student-visa",
  },
  {
    name: "Passport Services",
    icon: BookOpen,
    tag: "Fast Track",
    description: "Urgent passport renewals, first-time applications, second British passports, and expedited handling.",
    slug: "passport-services",
  },
  {
    name: "OCI Services",
    icon: Landmark,
    tag: "Official",
    description: "Complete Overseas Citizen of India (OCI) registration, conversion from PIO, renewals, and consular updates.",
    slug: "oci-services",
  },
  {
    name: "Counsellor Services",
    icon: Building2,
    tag: "Consular",
    description: "Official embassy attestation, consular legalizations, power of attorney, apostille, and verified affidavits.",
    slug: "counsellor-services",
  },
  {
    name: "Family Visa",
    icon: Heart,
    tag: "Reunion",
    description: "Spouse, dependent child, and parent visas with thorough proof-of-relationship document verification.",
    slug: "family-visa",
  },
  {
    name: "Medical Visa",
    icon: Stethoscope,
    tag: "Urgent",
    description: "Express clearances for specialized overseas medical treatments, doctor appointments, and medical companions.",
    slug: "medical-visa",
  },
  {
    name: "Transit Visa",
    icon: ArrowRightLeft,
    tag: "Layover",
    description: "Hassle-free short-stay permits and airside transit permissions for layovers between connected flights.",
    slug: "transit-visa",
  },
];

const testimonials = [
  { name: "Sarah Mitchell", quote: "GO VISAS made my US visa application incredibly smooth. Got approved in just 5 days!", rating: 5, route: "UK → USA", type: "Tourist Visa" },
  { name: "James Okonkwo", quote: "Professional service from start to finish. The document upload system was very easy to use.", rating: 5, route: "UK → Canada", type: "Student Visa" },
  { name: "Priya Sharma", quote: "Excellent support team. They answered all my questions promptly via WhatsApp.", rating: 5, route: "UK → Australia", type: "Business Visa" },
  { name: "Mohammed Al-Rashid", quote: "Fast processing and transparent pricing. Highly recommend for UAE visas.", rating: 4, route: "UK → UAE", type: "Tourist Visa" },
  { name: "Emma Thompson", quote: "Best visa service in the UK. Used them twice now and both times were perfect.", rating: 5, route: "UK → Japan", type: "Tourist Visa" },
];

const stats = [
  { label: "Visas Processed", value: 10000, suffix: "+" },
  { label: "Countries Covered", value: 50, suffix: "+" },
  { label: "Years Experience", value: 12, suffix: "+" },
  { label: "Approval Rate", value: 98, suffix: "%" },
];

const originCountries = [
  { id: "1", name: "United Kingdom", flag: "🇬🇧" },
  { id: "2", name: "India", flag: "🇮🇳" },
  { id: "3", name: "Pakistan", flag: "🇵🇰" },
  { id: "4", name: "Nigeria", flag: "🇳🇬" },
  { id: "5", name: "Bangladesh", flag: "🇧🇩" },
];

const destinationCountries: Record<string, { id: string; name: string; flag: string }[]> = {
  "1": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d5", name: "Japan", flag: "🇯🇵" },
    { id: "d6", name: "India", flag: "🇮🇳" },
  ],
  "2": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
  "3": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
  "4": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
  ],
  "5": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
};

const visaTypesForSelector = ["Tourist Visa", "Business Visa", "Student Visa"];

// ─── Animated Counter Hook ───

function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!start || hasStarted) return;
    setHasStarted(true);
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, end, duration, hasStarted]);

  return count;
}

// ─── Intersection Observer Hook ───

function useInView(threshold: number = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

// ─── Section Parallax Scroll Hook ───

function useSectionParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const totalDistance = rect.height + windowHeight;
            const currentPos = windowHeight - rect.top;
            const progress = Math.min(Math.max(currentPos / totalDistance, 0), 1);
            setScrollProgress(progress);
            // Dynamic pronounced parallax glide (260px depth movement)
            setParallaxOffset((progress - 0.5) * 260);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { ref, scrollProgress, parallaxOffset };
}

// ─── Scroll Reveal Wrapper ───

function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 800,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "fade" | "zoom";
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const { ref, isInView } = useInView(0.05);

  const getDirectionStyles = () => {
    switch (direction) {
      case "up":
        return "translate-y-12";
      case "down":
        return "-translate-y-12";
      case "left":
        return "translate-x-12";
      case "right":
        return "-translate-x-12";
      case "fade":
        return "";
      case "zoom":
        return "scale-95";
      default:
        return "translate-y-12";
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
      className={`opacity-0 transition-all ease-out ${
        isInView
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : getDirectionStyles()
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ─── Country Selector Widget ───

function CountrySelector() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [visaType, setVisaType] = useState("");
  const [originOpen, setOriginOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [visaOpen, setVisaOpen] = useState(false);

  const availableDestinations = origin ? destinationCountries[origin] || [] : [];

  const handleOriginChange = (id: string) => {
    setOrigin(id);
    setDestination("");
    setVisaType("");
    setOriginOpen(false);
  };

  const handleDestChange = (id: string) => {
    setDestination(id);
    setVisaType("");
    setDestOpen(false);
  };

  const selectedOrigin = originCountries.find((c) => c.id === origin);
  const selectedDest = availableDestinations.find((c) => c.id === destination);

  const getApplyUrl = () => {
    if (!selectedOrigin || !selectedDest || !visaType) return "#";
    // We map back the selected items to pass in query params
    return `/portal/apply?from=${selectedOrigin.name}&to=${selectedDest.name}&type=${encodeURIComponent(visaType)}`;
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-5 sm:p-6 w-full border border-gray-100/50 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 text-left">
        {/* Origin / Nationality */}
        <div className="relative text-left">
          <label className="block text-left text-[11px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider pl-0.5">
            My Nationality
          </label>
          <button
            onClick={() => { setOriginOpen(!originOpen); setDestOpen(false); setVisaOpen(false); }}
            className="w-full flex items-center justify-between gap-2 h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-lg)] text-xs font-semibold hover:border-brand-red transition-colors text-left focus:outline-none"
          >
            <span className={selectedOrigin ? "text-gray-900" : "text-gray-400"}>
              {selectedOrigin ? `${selectedOrigin.flag} ${selectedOrigin.name}` : "Select nationality"}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {originOpen && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in text-left">
              {originCountries.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleOriginChange(c.id)}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors flex items-center gap-2"
                >
                  <span className="text-sm">{c.flag}</span>
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Destination Country */}
        <div className="relative text-left">
          <label className="block text-left text-[11px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider pl-0.5">
            Destination
          </label>
          <button
            onClick={() => { if (origin) { setDestOpen(!destOpen); setOriginOpen(false); setVisaOpen(false); }}}
            disabled={!origin}
            className="w-full flex items-center justify-between gap-2 h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-lg)] text-xs font-semibold hover:border-brand-red transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left focus:outline-none"
          >
            <span className={selectedDest ? "text-gray-900" : "text-gray-400"}>
              {selectedDest ? `${selectedDest.flag} ${selectedDest.name}` : "Select destination"}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {destOpen && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in text-left">
              {availableDestinations.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleDestChange(c.id)}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors flex items-center gap-2"
                >
                  <span className="text-sm">{c.flag}</span>
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Service Required */}
        <div className="relative text-left">
          <label className="block text-left text-[11px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider pl-0.5">
            Service Required
          </label>
          <button
            onClick={() => { if (destination) { setVisaOpen(!visaOpen); setOriginOpen(false); setDestOpen(false); }}}
            disabled={!destination}
            className="w-full flex items-center justify-between gap-2 h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-lg)] text-xs font-semibold hover:border-brand-red transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left focus:outline-none"
          >
            <span className={visaType ? "text-gray-900" : "text-gray-400"}>
              {visaType || "Select service"}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {visaOpen && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in text-left">
              {visaTypesForSelector.map((v) => (
                <button
                  key={v}
                  onClick={() => { setVisaType(v); setVisaOpen(false); }}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors"
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Link href={getApplyUrl()}>
        <Button
          className="w-full h-11 text-xs font-bold gap-2 shadow-lg shadow-red-500/20 bg-brand-red hover:bg-brand-red-dark transition-all duration-300"
          disabled={!origin || !destination || !visaType}
        >
          <Search className="w-4 h-4" />
          Check Requirements & Apply
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>
      </Link>
    </div>
  );
}

// ─── Stat Counter ───

function StatCounter({ label, value, suffix, isInView }: { label: string; value: number; suffix: string; isInView: boolean }) {
  const count = useCountUp(value, 2000, isInView);

  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tracking-tight">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-white/70 text-xs sm:text-sm font-semibold uppercase tracking-wider">{label}</div>
    </div>
  );
}

// ─── Testimonial Card ───

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 min-w-[300px] sm:min-w-[350px] relative flex flex-col justify-between overflow-hidden group">
      {/* Decorative Brand Accent Line */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-brand-red to-brand-navy opacity-80" />
      
      <div>
        <div className="flex justify-between items-start mb-4 pl-1">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
              />
            ))}
          </div>
          <Quote className="w-8 h-8 text-brand-red/10 group-hover:text-brand-red/20 transition-colors duration-300" />
        </div>
        <p className="text-gray-700 text-sm leading-relaxed mb-6 italic relative z-10 pl-1">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-gray-50 pt-4 mt-auto pl-1">
        <div>
          <p className="font-bold text-brand-navy text-sm">{testimonial.name}</p>
          <p className="text-xs text-muted font-medium flex items-center gap-1 mt-0.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
            {testimonial.route}
          </p>
        </div>
        <Badge variant="secondary" className="text-[10px] font-semibold bg-brand-navy/5 text-brand-navy border-none hover:bg-brand-navy/10 px-2.5 py-0.5">
          {testimonial.type}
        </Badge>
      </div>
    </div>
  );
}

// ─── Contact / Visa Inquiry Form Component ───

function ContactInquirySection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Tourist Visa");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section className="py-20 sm:py-28 bg-canvas relative overflow-hidden" id="contact-inquiry">
      {/* Background ambient accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-brand-red/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-50 text-brand-red border-red-100 px-3.5 py-1 font-bold text-xs uppercase tracking-wider">
              <HeadphonesIcon className="w-3.5 h-3.5 mr-1 text-brand-red" />
              Quick Assistance
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3 tracking-tight">
              Get in Touch With Our Visa Specialists
            </h2>
            <p className="text-muted text-base max-w-xl mx-auto leading-relaxed">
              Have questions about your visa requirements or application? Send us an inquiry and our team will get back to you within 15 minutes.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="zoom" delay={100} duration={850}>
          <div className="bg-white rounded-3xl shadow-2xl p-7 sm:p-11 border border-gray-100 relative">
            {submitted ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-100">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy">
                  Inquiry Sent Successfully!
                </h3>
                <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-brand-navy">{name}</span>. One of our senior visa consultants has received your inquiry and will contact you via email or phone shortly.
                </p>
                <div className="pt-4">
                  <Button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    variant="outline"
                    className="cursor-pointer"
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Miller"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+44 7123 456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-12 px-3.5 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Tourist Visa">🏖️ Tourist Visa</option>
                      <option value="Business Visa">💼 Business Visa</option>
                      <option value="Student Visa">🎓 Student Visa</option>
                      <option value="Passport Services">🛂 Passport Services</option>
                      <option value="OCI Services">🏛️ OCI Services</option>
                      <option value="Counsellor Services">⚖️ Counsellor Services</option>
                      <option value="Family Visa">👨‍👩‍👧‍👦 Family Visa</option>
                      <option value="Other">🌍 Other Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                    How Can We Help You? *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your travel plans, visa requirements, timeline, or any questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all resize-none"
                  />
                </div>

                <div className="pt-1">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm shadow-lg shadow-red-500/25 rounded-xl gap-2 transition-all duration-300 cursor-pointer"
                  >
                    {loading ? (
                      "Sending Your Inquiry..."
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Visa Inquiry
                      </>
                    )}
                  </Button>
                </div>

                {/* Trust Footer */}
                <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100 gap-2">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-brand-red" />
                    Average response: 15 mins
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                    Direct Phone & WhatsApp Support
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Shield className="w-3.5 h-3.5 text-blue-600" />
                    100% Confidential Consultation
                  </span>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Main Page ───

export default function HomePage() {
  const statsSection = useInView(0.3);
  const servicesParallax = useSectionParallax();
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-0 bg-brand-navy">
        {/* Real Airport Terminal Background Image (Clean architectural photography, no people or faces) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/airport-hero.jpg')`,
          }}
        />

        {/* Subtle, Balanced Overlay so the airport image is clearly visible and vibrant */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/65 via-brand-navy/35 to-black/20" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Context, Selector & Trust Badges */}
            <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              
              {/* Animated Sparkles Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white/90 text-xs sm:text-sm mb-6 animate-fade-in">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Trusted by 10,000+ customers worldwide</span>
              </div>

              {/* Catchy Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight animate-fade-in-up tracking-tight">
                Your Global Journey
                <br />
                <span className="bg-gradient-to-r from-brand-red-light to-brand-red bg-clip-text text-transparent">
                  Starts Here.
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base md:text-lg text-white/70 mb-8 max-w-xl animate-fade-in-up delay-200 leading-relaxed">
                Fast, reliable UK-based visa services for over 50+ destinations worldwide.
                Expert consultants, transparent pricing, and seamless application tracking.
              </p>

              {/* Country Selector Widget Container */}
              <div className="animate-fade-in-up delay-300 w-full max-w-xl">
                <CountrySelector />
              </div>

              {/* Trust badges footer */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-8 animate-fade-in delay-500">
                {[
                  { icon: Users, label: "10,000+ Visas" },
                  { icon: Award, label: "98% Approval" },
                  { icon: Star, label: "5-Star Google Reviews" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-white/80 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm">
                    <Icon className={`w-3.5 h-3.5 ${label.includes("Google") ? "text-amber-400 fill-amber-400" : "text-brand-red-light"}`} />
                    <span className="text-[10px] sm:text-xs font-semibold tracking-wide uppercase">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Showcase Artwork */}
            <div className="lg:col-span-5 relative w-full max-w-md lg:max-w-none mx-auto mt-8 lg:mt-0">
              
              {/* Glow Behind Container */}
              <div className="absolute -inset-4 bg-gradient-to-r from-brand-red to-blue-600 rounded-[2.5rem] opacity-20 lg:opacity-30 blur-2xl animate-pulse-subtle" />
              
              {/* Glass Frame for Illustration */}
              <div className="relative bg-white/5 backdrop-blur-md rounded-3xl p-3 border border-white/10 shadow-2xl overflow-hidden animate-float">
                <img
                  src="/images/hero-travel.png"
                  alt="Travel Illustration Graphic"
                  className="rounded-2xl w-full object-cover shadow-inner bg-brand-navy-dark"
                />
              </div>

              {/* Floating Stat Badge 1 */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white/95 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5 sm:gap-3 animate-float [animation-delay:1s] hover:scale-105 transition-transform duration-300">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 font-medium">Approval Rate</div>
                  <div className="text-sm sm:text-base font-bold text-brand-navy">98% Verified</div>
                </div>
              </div>

              {/* Floating Stat Badge 2 */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white/95 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5 sm:gap-3 animate-float [animation-delay:2.5s] hover:scale-105 transition-transform duration-300">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-50 flex items-center justify-center text-brand-red">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 font-medium">Processing Time</div>
                  <div className="text-sm sm:text-base font-bold text-brand-navy">5 Days Average</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Chevron indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-5 h-5 text-white/40" />
        </div>
      </section>

      {/* ═══ FEATURED DESTINATIONS ═══ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-red-50 text-brand-red border-red-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 mr-1 text-brand-red animate-spin-slow" />
                Popular Routes
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                Popular Visa Destinations
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Explore our most requested visa destinations with fast processing times, expert reviews, and transparent pricing.
              </p>
            </div>
          </ScrollReveal>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest, i) => (
              <ScrollReveal key={dest.slug} direction="up" delay={i * 100} duration={600}>
                <Link href={`/destinations/${dest.slug}`}>
                  <Card className="group overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer bg-white rounded-2xl flex flex-col h-full">
                    
                    {/* Visual Card Banner */}
                    <div className="relative h-56 overflow-hidden bg-brand-navy/5">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Dark gradient shadow inside banner */}
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy/10 to-transparent" />
                      
                      {/* Circular Glass Country Badge with Real Flag Image */}
                      <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-white/95 backdrop-blur-md pl-2.5 pr-3.5 py-1.5 rounded-full shadow-lg border border-white/80 transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={dest.flagImage}
                          alt={`${dest.name} flag`}
                          className="w-5 h-3.5 object-cover rounded-xs shadow-xs shrink-0"
                        />
                        <span className="text-xs font-extrabold text-brand-navy tracking-wider uppercase leading-none">
                          {dest.name}
                        </span>
                      </div>
                    </div>
                    
                    {/* Description & Starting Price Details */}
                    <CardContent className="p-6 flex flex-col justify-between flex-grow">
                      <div className="flex items-center justify-between mt-auto">
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Starting Price</p>
                          <p className="text-2xl font-black text-brand-navy">
                            £{dest.price}
                          </p>
                        </div>
                        <Button size="sm" className="gap-1.5 bg-brand-navy hover:bg-brand-red text-white transition-all duration-300 font-semibold group-hover:shadow-md">
                          Apply Now
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={150}>
            <div className="text-center mt-12">
              <Link href="/destinations">
                <Button variant="outline" size="lg" className="gap-2 font-bold hover:bg-brand-navy hover:text-white transition-colors duration-300">
                  View All Destinations
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ OUR SERVICES (WITH PARALLAX WHITE SAND BEACH BACKDROP) ═══ */}
      <section
        ref={servicesParallax.ref}
        className="relative py-24 sm:py-32 overflow-hidden"
      >
        {/* Parallax Background with Dynamic Scroll Image Transition */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Image 1: 4K Ultra-Sharp White Sand Beach Paradise */}
          <div
            className="absolute inset-0 w-full h-[150%] -top-[25%] bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: "url('/images/beach-backdrop-1.jpg')",
              transform: `translate3d(0, ${servicesParallax.parallaxOffset}px, 0) scale(1.08)`,
              opacity: 1 - Math.max(0, Math.min(1, (servicesParallax.scrollProgress - 0.25) / 0.45)),
              transition: "opacity 0.25s ease-out",
            }}
          />

          {/* Image 2: 4K Ultra-Sharp Maldives Overwater Lagoon Sunset (Crossfades in as user scrolls through) */}
          <div
            className="absolute inset-0 w-full h-[150%] -top-[25%] bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: "url('/images/beach-backdrop-2.jpg')",
              transform: `translate3d(0, ${servicesParallax.parallaxOffset * 0.85}px, 0) scale(1.08)`,
              opacity: Math.max(0, Math.min(1, (servicesParallax.scrollProgress - 0.25) / 0.45)),
              transition: "opacity 0.25s ease-out",
            }}
          />

          {/* Light, Crystal-Clear Overlay: 4K Beach, Turquoise Lagoon, & Palms are 100% visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/30 via-transparent to-brand-navy/35" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-brand-navy/70 text-white border-white/20 backdrop-blur-md px-4 py-1.5 font-bold text-xs uppercase tracking-wider shadow-lg">
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-yellow-300" />
                Comprehensive Solutions
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                Our Services
              </h2>
              <p className="text-white text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
                We offer a comprehensive range of visa, passport, and consular services tailored to your travel, business, and legal needs.
              </p>
            </div>
          </ScrollReveal>

          {/* 3x3 Beautified Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visaTypes.map(({ name, icon: Icon, description, slug }, i) => (
              <ScrollReveal key={slug} direction="up" delay={i * 60} duration={600}>
                <Link href={`/services/${slug}`} className="block h-full">
                  <div className="h-full bg-white/95 hover:bg-white backdrop-blur-xl border border-white shadow-xl hover:shadow-2xl hover:shadow-red-500/15 rounded-3xl p-6 sm:p-7 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between group relative overflow-hidden">
                    {/* Glowing Top Accent Strip on hover */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red via-brand-red to-brand-navy opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div>
                      {/* Top Icon Container */}
                      <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 flex items-center justify-center text-brand-navy group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-red-dark group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300 shadow-sm mb-5">
                        <Icon className="w-7 h-7" />
                      </div>

                      <h3 className="font-extrabold text-xl text-brand-navy mb-2.5 group-hover:text-brand-red transition-colors duration-300">
                        {name}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        {description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-brand-red text-xs font-bold transition-all duration-300 group-hover:translate-x-1">
                      <span>Learn requirements & apply</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={200}>
            <div className="text-center mt-14">
              <Link href="/services">
                <Button
                  size="lg"
                  className="gap-2 font-bold bg-white text-brand-navy hover:bg-brand-red hover:text-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl px-8 cursor-pointer"
                >
                  View All Services
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ DESIGNER GALLERY WALL SECTION ═══ */}
      <section className="py-20 sm:py-28 bg-white overflow-hidden border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-red-50 text-brand-red border-red-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 mr-1 text-brand-red animate-pulse" />
                Life Beyond Visas
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                Where Will You Go Next?
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                From reuniting with family to expanding global business operations or studying abroad, we help pave your way.
              </p>
            </div>
          </ScrollReveal>

          {/* Asymmetrical Masonry Grid Wall */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Grid Item 1: Large Box (2 columns, 2 rows) */}
            <ScrollReveal direction="left" delay={100} duration={800} className="md:col-span-2 md:row-span-2">
              <div className="relative overflow-hidden rounded-3xl h-[450px] group shadow-xl border border-gray-100/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <img
                  src="/images/family-vacation.jpg"
                  alt="Happy family on a vacation trip"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h4 className="font-extrabold text-xl sm:text-2xl">Family Reunions & Vacations</h4>
                  <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-relaxed">Paving the way for happy family moments and unforgettable holiday adventures worldwide.</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Grid Item 2: Wide Box (2 columns, 1 row) */}
            <ScrollReveal direction="right" delay={200} duration={800} className="md:col-span-2">
              <div className="relative overflow-hidden rounded-3xl h-[213px] group shadow-xl border border-gray-100/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <img
                  src="/images/business-trip.jpg"
                  alt="Business trip operations"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <h4 className="font-extrabold text-lg">Global Business Operations</h4>
                  <p className="text-xs text-white/85 mt-1 leading-relaxed">Attend corporate conferences, board summits, and explore international market expansion options.</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Grid Item 3: Regular Box (1 column, 1 row) */}
            <ScrollReveal direction="up" delay={300} duration={800}>
              <div className="relative overflow-hidden rounded-3xl h-[213px] group shadow-xl border border-gray-100/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <img
                  src="/images/student-life.jpg"
                  alt="International student life"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-bold text-sm">Higher Studies</h4>
                  <p className="text-[10px] text-white/80 mt-0.5 leading-relaxed">Enroll at top-tier universities globally with our study visa guidance.</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Grid Item 4: Regular Box (1 column, 1 row) */}
            <ScrollReveal direction="up" delay={400} duration={800}>
              <div className="relative overflow-hidden rounded-3xl h-[213px] group shadow-xl border border-gray-100/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <img
                  src="/images/travel-adventure.jpg"
                  alt="Travel adventure sightseeing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-bold text-sm">Leisure Sightseeing</h4>
                  <p className="text-[10px] text-white/85 mt-0.5 leading-relaxed">Explore iconic viewpoints, cities, and historic monuments effortlessly.</p>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="py-20 sm:py-28 bg-canvas border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-green-50 text-green-700 border-green-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 mr-1 text-green-600" />
                Simple Process
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                How It Works
            </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Get your visa in 4 simple steps. Our streamlined process makes visa applications effortless and online.
            </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            {/* Connection Line (desktop) */}
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-red via-brand-navy to-emerald-500 opacity-20" />

            {[
              { step: "01", icon: Globe, title: "Select Destination", desc: "Choose your origin and destination country, then pick your visa type.", color: "from-brand-red to-brand-red-dark", glow: "group-hover:shadow-red-500/20" },
              { step: "02", icon: FileText, title: "Submit Order Form", desc: "Fill in your application form with personal and travel details.", color: "from-brand-navy to-brand-navy-dark", glow: "group-hover:shadow-blue-500/20" },
              { step: "03", icon: Upload, title: "Upload Documents", desc: "Securely upload your passport, photos, and supporting documents.", color: "from-indigo-600 to-indigo-800", glow: "group-hover:shadow-indigo-500/20" },
              { step: "04", icon: CheckCircle, title: "Receive Your Visa", desc: "Track your application in real-time and receive your approved visa.", color: "from-emerald-600 to-emerald-800", glow: "group-hover:shadow-emerald-500/20" },
            ].map(({ step, icon: Icon, title, desc, color, glow }, i) => (
              <ScrollReveal key={step} direction="up" delay={i * 150} duration={600}>
                <div className="relative text-center group bg-white p-7 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between overflow-hidden">
                  {/* High-visibility stylish step badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-brand-navy/10 text-brand-navy border border-brand-navy/15 group-hover:bg-brand-red group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm">
                    Step {step}
                  </div>

                  <div className="pt-2">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative z-10 ${glow}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-brand-navy mb-2">{title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 mr-1 text-amber-600" />
                Why Us
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                Why Choose GO VISAS
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                We go above and beyond to ensure your visa application process is smooth, quick, and successful.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "Expert Consultants", desc: "Our team of experienced immigration experts guide you through every step of the visa process." },
              { icon: Lock, title: "Secure Data Handling", desc: "Your documents are encrypted and safely stored. We strictly take your privacy seriously." },
              { icon: TrendingUp, title: "Real-Time Tracking", desc: "Track your application status 24/7 in our client portal from submission to embassy collection." },
              { icon: DollarSign, title: "Competitive Pricing", desc: "Transparent prices with no hidden charges. Choose standard or priority processing models." },
              { icon: HeadphonesIcon, title: "Dedicated Support", desc: "Get real human assistance via WhatsApp, email, or telephone. We are always responsive." },
              { icon: Shield, title: "Service Guarantee", desc: "In the highly unlikely event that we cannot process your application, get a transparent refund." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} direction="up" delay={i * 100} duration={600}>
                <Card className="p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 bg-white group rounded-2xl h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center mb-4 group-hover:bg-brand-red group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-bold text-brand-navy mb-2 group-hover:text-brand-red transition-colors duration-300">{title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section
        ref={statsSection.ref}
        className="py-20 sm:py-24 bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} direction="up" delay={i * 100} duration={700}>
                <StatCounter
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  isInView={statsSection.isInView}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 mr-1 fill-amber-400 text-amber-500" />
                Customer Reviews
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                What Our Customers Say
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Read real reviews from thousands of satisfied travelers who successfully obtained their visa via GO VISAS.
              </p>
            </div>
          </ScrollReveal>

          {/* Testimonial slider */}
          <ScrollReveal direction="up" delay={150} duration={900}>
            <div className="relative">
              <div className="overflow-hidden">
                <div
                  className="flex gap-6 transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${testimonialIndex * 380}px)` }}
                >
                  {[...testimonials, ...testimonials].map((t, i) => (
                    <TestimonialCard key={i} testimonial={t} />
                  ))}
                </div>
              </div>

              {/* Carousel navigation dots */}
              <div className="flex items-center justify-center gap-2.5 mt-10">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === testimonialIndex
                        ? "bg-brand-red w-8"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                    aria-label={`Go to testimonial slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ VISA INQUIRY / CONTACT FORM ═══ */}
      <ContactInquirySection />

      <Footer />
    </main>
  );
}
