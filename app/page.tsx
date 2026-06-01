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
} from "lucide-react";

// ─── Sample Data (will be DB-driven) ───

const destinations = [
  { name: "United States", flag: "🇺🇸", visa: "Tourist Visa", price: 149, slug: "united-states", image: "/images/usa.png" },
  { name: "Canada", flag: "🇨🇦", visa: "Tourist Visa", price: 129, slug: "canada", image: "/images/canada.png" },
  { name: "Australia", flag: "🇦🇺", visa: "Tourist Visa", price: 169, slug: "australia", image: "/images/australia.png" },
  { name: "UAE", flag: "🇦🇪", visa: "Tourist Visa", price: 89, slug: "uae", image: "/images/uae.png" },
  { name: "Japan", flag: "🇯🇵", visa: "Tourist Visa", price: 139, slug: "japan", image: "/images/japan.png" },
  { name: "India", flag: "🇮🇳", visa: "Tourist Visa", price: 79, slug: "india", image: "/images/india.png" },
];

const visaTypes = [
  { name: "Tourist Visa", icon: Umbrella, description: "For leisure travel and holidays", slug: "tourist-visa" },
  { name: "Business Visa", icon: Briefcase, description: "For meetings and conferences", slug: "business-visa" },
  { name: "Student Visa", icon: GraduationCap, description: "For education and studies", slug: "student-visa" },
  { name: "Family Visa", icon: Heart, description: "For family reunification", slug: "family-visa" },
  { name: "Medical Visa", icon: Stethoscope, description: "For medical treatment abroad", slug: "medical-visa" },
  { name: "Transit Visa", icon: ArrowRightLeft, description: "For passing through a country", slug: "transit-visa" },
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
  { label: "Years Experience", value: 12, suffix: "" },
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
    <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-5 sm:p-6 w-full border border-gray-100/50">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {/* Origin Country */}
        <div className="relative">
          <label className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
            Travelling From
          </label>
          <button
            onClick={() => { setOriginOpen(!originOpen); setDestOpen(false); setVisaOpen(false); }}
            className="w-full flex items-center justify-between gap-2 h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-lg)] text-xs font-semibold hover:border-brand-red transition-colors text-left focus:outline-none"
          >
            <span className={selectedOrigin ? "text-gray-900" : "text-gray-400"}>
              {selectedOrigin ? `${selectedOrigin.flag} ${selectedOrigin.name}` : "Select country"}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {originOpen && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in">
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
        <div className="relative">
          <label className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
            Going To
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
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in">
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

        {/* Visa Type */}
        <div className="relative">
          <label className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
            Visa Type
          </label>
          <button
            onClick={() => { if (destination) { setVisaOpen(!visaOpen); setOriginOpen(false); setDestOpen(false); }}}
            disabled={!destination}
            className="w-full flex items-center justify-between gap-2 h-11 px-3.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-lg)] text-xs font-semibold hover:border-brand-red transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left focus:outline-none"
          >
            <span className={visaType ? "text-gray-900" : "text-gray-400"}>
              {visaType || "Select visa type"}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {visaOpen && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg max-h-48 overflow-y-auto animate-scale-in">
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

// ─── Main Page ───

export default function HomePage() {
  const statsSection = useInView(0.3);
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
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-0">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030]" />
        
        {/* Decorative Wave Map Overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23ffffff' fill-opacity='0.3' d='M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundSize: "cover",
            backgroundPosition: "bottom",
          }}
        />

        {/* Floating Ambient Light Rings */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-red/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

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
                  Starts Here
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

              {/* Regulator trust footer */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-8 animate-fade-in delay-500">
                {[
                  { icon: Shield, label: "IAA Regulated" },
                  { icon: Users, label: "10,000+ Visas" },
                  { icon: Award, label: "98% Approval" },
                  { icon: Star, label: "5-Star Trustpilot" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-white/60 bg-white/5 backdrop-blur-xs px-3 py-1.5 rounded-full border border-white/5">
                    <Icon className="w-3.5 h-3.5 text-brand-red-light" />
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
                Popular Destinations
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
                      
                      {/* Circular Glass Country Badge */}
                      <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-white/20">
                        <span className="text-xl leading-none">{dest.flag}</span>
                        <span className="text-xs font-bold text-brand-navy tracking-wide uppercase">{dest.name}</span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="bg-brand-red text-white border-0 hover:bg-brand-red-dark mb-1 px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                          {dest.visa}
                        </Badge>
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

      {/* ═══ OUR SERVICES ═══ */}
      <section className="py-20 sm:py-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-blue-50 text-brand-navy border-blue-100 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 mr-1 text-brand-navy" />
                What We Offer
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">
                Our Visa Services
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                We offer a comprehensive range of visa services tailored to your travel, business, and educational needs.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaTypes.map(({ name, icon: Icon, description, slug }, i) => (
              <ScrollReveal key={slug} direction="up" delay={i * 100} duration={600}>
                <Link href={`/services/${slug}`}>
                  <Card className="group p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer border border-gray-100 shadow-sm bg-white rounded-2xl flex flex-col justify-between h-full">
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 flex items-center justify-center mb-5 group-hover:bg-brand-red group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-7 h-7 text-brand-navy group-hover:text-white transition-colors duration-300" />
                      </div>
                      <h3 className="font-bold text-lg text-brand-navy mb-2 group-hover:text-brand-red transition-colors duration-300">
                        {name}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed">{description}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-brand-red text-sm font-semibold transition-all duration-300 group-hover:translate-x-1">
                      <span>Learn requirements</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={200}>
            <div className="text-center mt-12">
              <Link href="/services">
                <Button variant="outline" size="lg" className="gap-2 font-bold hover:bg-brand-navy hover:text-white transition-colors duration-300">
                  View All Visa Services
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
                  src="/images/family-vacation.png"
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
                  src="/images/business-trip.png"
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
                  src="/images/student-life.png"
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
                  src="/images/travel-adventure.png"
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
              { step: "02", icon: FileText, title: "Complete Application", desc: "Fill in your application form with personal and travel details.", color: "from-brand-navy to-brand-navy-dark", glow: "group-hover:shadow-blue-500/20" },
              { step: "03", icon: Upload, title: "Upload Documents", desc: "Securely upload your passport, photos, and supporting documents.", color: "from-indigo-600 to-indigo-800", glow: "group-hover:shadow-indigo-500/20" },
              { step: "04", icon: CheckCircle, title: "Receive Your Visa", desc: "Track your application in real-time and receive your approved visa.", color: "from-emerald-600 to-emerald-800", glow: "group-hover:shadow-emerald-500/20" },
            ].map(({ step, icon: Icon, title, desc, color, glow }, i) => (
              <ScrollReveal key={step} direction="up" delay={i * 150} duration={600}>
                <div className="relative text-center group bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative z-10 ${glow}`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute top-4 right-4 text-3xl font-black text-gray-100 group-hover:text-brand-red/10 transition-colors duration-300 select-none">
                    {step}
                  </div>
                  <h3 className="font-bold text-lg text-brand-navy mb-2">{title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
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

      {/* ═══ NEWSLETTER ═══ */}
      <section className="py-20 sm:py-28 bg-canvas">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="zoom" delay={100} duration={850}>
            <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-100">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-red to-brand-red-dark flex items-center justify-center mx-auto mb-6 shadow-md">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3 tracking-tight">
                Get Free Visa Advice
              </h2>
              <p className="text-muted text-sm sm:text-base mb-8 max-w-md mx-auto leading-relaxed">
                Subscribe to our newsletter for the latest visa regulations, embassy travel updates, and premium offers.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 h-12 px-4 rounded-[var(--radius-lg)] border border-gray-200 bg-gray-50 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                  required
                />
                <Button className="h-12 px-6 gap-2 shadow-lg shadow-red-500/25 bg-brand-red hover:bg-brand-red-dark text-xs sm:text-sm font-bold transition-all duration-300">
                  <Send className="w-4 h-4" />
                  Subscribe
                </Button>
              </form>
              <p className="text-[10px] text-gray-400 mt-4 font-semibold tracking-wide">
                No spam. Unsubscribe at any time. We strictly respect your privacy.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
