"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  FileText,
  Upload,
  CreditCard,
  CheckCircle,
  Shield,
  Clock,
  HeadphonesIcon,
  ArrowRight,
  Zap,
  Plane,
} from "lucide-react";
import Link from "next/link";

export default function HowItWorksPage() {
  const steps = [
    {
      step: 1,
      icon: Globe,
      title: "Select Your Destination",
      description: "Choose your origin and destination country from our list of 50+ supported nations. Then select the visa type that fits your travel purpose — tourist, business, student, or family.",
      details: [
        "Our smart selector only shows valid country pairings",
        "View processing times and pricing upfront",
        "Multiple visa types available per destination",
      ],
      color: "from-brand-red to-brand-red-dark",
    },
    {
      step: 2,
      icon: FileText,
      title: "Submit Order Form",
      description: "Fill in a tailored application form specific to your visa type and destination. Each form is designed to collect exactly what the embassy requires.",
      details: [
        "Dynamic forms with helpful hints for every field",
        "Save your progress and return anytime",
        "Auto-validation ensures no mistakes",
      ],
      color: "from-brand-navy to-brand-navy-dark",
    },
    {
      step: 3,
      icon: Upload,
      title: "Upload Your Documents",
      description: "Securely upload your passport scan, photos, bank statements, and any other required documents. Our system checks document quality automatically.",
      details: [
        "Drag-and-drop file upload interface",
        "Accepted formats: PDF, JPG, PNG",
        "Encrypted storage for your security",
      ],
      color: "from-purple-600 to-purple-800",
    },
    {
      step: 4,
      icon: CreditCard,
      title: "Review & Pay",
      description: "Review your complete application, apply any discount codes, and make a secure payment via Stripe. You'll receive an instant confirmation with your reference number.",
      details: [
        "Transparent pricing with no hidden fees",
        "Secure Stripe payment processing",
        "Invoice generated automatically",
      ],
      color: "from-emerald-600 to-emerald-800",
    },
    {
      step: 5,
      icon: CheckCircle,
      title: "Track & Receive Your Visa",
      description: "Track your application in real-time from our portal or the public tracker. Our team processes your application and keeps you updated at every step.",
      details: [
        "Real-time status updates via email and in-app",
        "Direct communication with your assigned agent",
        "Average processing: 5–15 business days",
      ],
      color: "from-green-600 to-green-800",
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/10 border-white/10 text-white">
            <Zap className="w-3 h-3 mr-1" /> Simple Process
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">How It Works</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Getting your visa has never been easier. Follow our 5 simple steps and let us handle the rest.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {steps.map(({ step, icon: Icon, title, description, details, color }, i) => (
              <div key={step} className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg relative`}>
                    <Icon className="w-10 h-10 text-white" />
                    <span className="absolute -top-3 -right-3 w-9 h-9 bg-brand-red text-white rounded-full flex items-center justify-center text-sm font-black shadow-lg border-2 border-white ring-2 ring-red-200">
                      0{step}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-brand-navy mb-3">{title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
                  <ul className="space-y-2">
                    {details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">Why Trust GO VISAS?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "IAA Regulated", desc: "We're registered with the Immigration Advisers Authority, ensuring the highest standards." },
              { icon: Clock, title: "Fast Processing", desc: "Most applications are processed within 5–15 business days." },
              { icon: HeadphonesIcon, title: "24/7 Support", desc: "Reach us via WhatsApp, email, or phone whenever you need help." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="border-0 shadow-sm text-center p-8">
                <Icon className="w-10 h-10 text-brand-red mx-auto mb-4" />
                <h3 className="font-semibold text-brand-navy mb-2">{title}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-navy to-brand-navy-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Plane className="w-12 h-12 text-brand-red mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Apply?</h2>
          <p className="text-white/70 mb-8">Start your visa application today and travel with confidence.</p>
          <Link href="/portal/apply">
            <Button size="lg" className="gap-2 shadow-lg shadow-red-500/30">
              Start Your Application
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
