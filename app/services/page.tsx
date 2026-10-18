"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  DollarSign,
  ArrowRight,
  Shield,
  CheckCircle,
  HelpCircle,
  FileText,
  Briefcase,
  GraduationCap,
  Users,
  HeartPulse,
  PlaneTakeoff,
  BookOpen,
  Landmark,
  Building2,
} from "lucide-react";
import Link from "next/link";

const visaServices = [
  {
    name: "Tourist Visa",
    slug: "tourist-visa",
    icon: Briefcase,
    emoji: "🏖️",
    description: "For holidaymakers, tourists, and individuals visiting friends or family in other countries.",
    price: 149,
    processing: "5–10 days",
    requirements: [
      "Valid passport (6+ months validity)",
      "Digital passport photo",
      "Flight itinerary & hotel bookings",
      "Bank statements (proof of funds)",
    ],
  },
  {
    name: "Business Visa",
    slug: "business-visa",
    icon: Briefcase,
    emoji: "💼",
    description: "For business trips, meetings, conferences, commercial ventures, and corporate negotiations.",
    price: 199,
    processing: "7–12 days",
    requirements: [
      "Valid passport (6+ months validity)",
      "Official invitation letter",
      "Company registration/employment proof",
      "Travel itinerary & accommodation",
    ],
  },
  {
    name: "Student Visa",
    slug: "student-visa",
    icon: GraduationCap,
    emoji: "🎓",
    description: "For academic studies, university programs, vocational courses, and exchange programs.",
    price: 179,
    processing: "10–15 days",
    requirements: [
      "Valid passport & passport photos",
      "University enrollment/admissions letter",
      "Tuition fees payment receipt",
      "Proof of maintenance/financial support",
    ],
  },
  {
    name: "Family Visit Visa",
    slug: "family-visa",
    icon: Users,
    emoji: "👨‍👩‍👧‍👦",
    description: "Reunite with your loved ones with our professional Family Visit Visa support, helping you visit friends, siblings, parents and relatives with confidence.",
    price: 249,
    processing: "15–30 days",
    requirements: [
      "Valid passport & photo ID",
      "Proof of relationship (certificates)",
      "Sponsor's proof of income/status",
      "Accommodation details",
    ],
  },
  {
    name: "Medical Visa",
    slug: "medical-visa",
    icon: HeartPulse,
    emoji: "🏥",
    description: "For patients travelling abroad for specialized medical treatments, surgeries, or consultations.",
    price: 159,
    processing: "3–7 days",
    requirements: [
      "Valid passport & patient record",
      "Medical letter from domestic physician",
      "Acceptance letter from host hospital",
      "Proof of medical expense coverage",
    ],
  },
  {
    name: "Transit Visa",
    slug: "transit-visa",
    icon: PlaneTakeoff,
    emoji: "✈️",
    description: "For passengers passing through foreign airports or country borders en route to destinations.",
    price: 59,
    processing: "2–4 days",
    requirements: [
      "Valid passport",
      "Visa for final destination country",
      "Confirmed onward flight ticket",
      "Transit airport details",
    ],
  },
  {
    name: "Passport Services",
    slug: "passport-services",
    icon: BookOpen,
    emoji: "🛂",
    description: "Urgent passport renewals, first-time applications, second passports, and expedited consular handling.",
    price: 129,
    processing: "3–7 days",
    requirements: [
      "Current or expired passport",
      "Digital biometric passport photos",
      "Countersignature / identity referee",
      "Proof of address & national insurance",
    ],
  },
  {
    name: "OCI Services",
    slug: "oci-services",
    icon: Landmark,
    emoji: "🏛️",
    description: "End-to-end Overseas Citizen of India (OCI) registration, conversion from PIO, renewals, and consular updates.",
    price: 219,
    processing: "15–30 days",
    requirements: [
      "Current foreign passport (minimum 6 months validity)",
      "Proof of Indian origin (surrender cert, previous Indian passport)",
      "Registered marriage certificate (if applying via spouse)",
      "Relationship proof / parents' documents",
    ],
  },
  {
    name: "Counsellor Services",
    slug: "counsellor-services",
    icon: Building2,
    emoji: "⚖️",
    description: "Official embassy attestation, consular legalizations, power of attorney, apostille, and verified affidavits.",
    price: 189,
    processing: "5–10 days",
    requirements: [
      "Original document requiring legalisation or attestation",
      "Valid passport / national photo ID of applicant",
      "Notary public certification (where required)",
      "Embassy appointment schedule voucher",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Services & Pricing</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Fast, secure, and professional visa, passport, and consular solutions for over 50+ destinations worldwide.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visaServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.slug} className="border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col group bg-white overflow-hidden">
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Icon & Title */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center text-brand-navy group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                          <span className="text-2xl">{service.emoji}</span>
                        </div>
                        <h2 className="text-xl font-bold text-brand-navy group-hover:text-brand-red transition-colors">{service.name}</h2>
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Pricing and Processing */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-100 mb-6 text-sm">
                        <div>
                          <p className="text-xs text-muted">Service Fee</p>
                          <p className="text-lg font-bold text-brand-navy">
                            From <span className="text-brand-red">£{service.price}</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted">Avg. Processing</p>
                          <p className="text-sm font-semibold text-brand-navy mt-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-muted" />
                            {service.processing}
                          </p>
                        </div>
                      </div>

                      {/* Key Requirements */}
                      <div>
                        <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-3">Key Requirements</h4>
                        <ul className="space-y-2">
                          {service.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                              <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="leading-snug">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-4">
                      <Link href={`/services/${service.slug}`} className="w-full block">
                        <Button className="w-full gap-2 group-hover:bg-brand-red group-hover:border-brand-red transition-colors">
                          View Details & Apply
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Promise */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "No Hidden Costs", desc: "All visa service fees are displayed upfront. Clear pricing with zero hidden charges or admin surprises.", icon: DollarSign },
              { title: "Guaranteed Security", desc: "Our client portal encrypts data using SSL. Passports and financial records are protected with bank-grade security.", icon: Shield },
              { title: "Expert Support", desc: "Our UK visa consultants review every application to maximize the success rates before embassy submission.", icon: HelpCircle }
            ].map((promise, i) => {
              const Icon = promise.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/5 flex items-center justify-center text-brand-red flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-1.5">{promise.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{promise.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
