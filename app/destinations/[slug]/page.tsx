"use client";

import { useParams } from "next/navigation";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  DollarSign,
  FileText,
  ChevronDown,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Plane,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { CountryFlag } from "@/components/ui/country-flag";

// Sample country data (will be DB-driven)
const countryData: Record<string, {
  name: string;
  flag: string;
  continent: string;
  image: string;
  overview: string;
  processingMin: number;
  processingMax: number;
  visaTypes: { name: string; icon: string; price: number; processing: string; expeditedPrice: number | null; expeditedDays: string | null; description: string; requirements: string[] }[];
  faqs: { question: string; answer: string }[];
}> = {
  "france": {
    name: "France",
    flag: "🇫🇷",
    continent: "Europe",
    image: "/images/destinations/france.jpg",
    overview: "From the romantic boulevards of Paris to the sun-soaked vineyards of Bordeaux and the French Riviera, France is one of the world's most cherished travel destinations. GO VISAS provides complete Schengen visa assistance.",
    processingMin: 5,
    processingMax: 12,
    visaTypes: [
      { name: "Schengen Tourist Visa", icon: "🏖️", price: 119, processing: "5–10 days", expeditedPrice: 199, expeditedDays: "3 days", description: "For holidays, sightseeing, and visiting family in France.", requirements: ["Valid passport (6+ months validity)", "Schengen application form", "2 passport photos", "Travel insurance (€30k coverage)", "Flight & hotel reservations", "Bank statements (3 months)"] },
      { name: "Business Visa", icon: "💼", price: 149, processing: "5–10 days", expeditedPrice: 229, expeditedDays: "3 days", description: "For meetings, conferences, and commercial engagements.", requirements: ["Valid passport", "Letter of invitation from French firm", "Proof of employment", "Travel insurance", "Accommodation proof"] },
    ],
    faqs: [
      { question: "Can I travel to other Schengen countries with a French visa?", answer: "Yes, a Schengen visa issued by France allows travel throughout all 29 Schengen zone member states." },
      { question: "Do UK passport holders need a visa for France?", answer: "UK citizens can visit France for up to 90 days in any 180-day period without a visa for tourism or business." },
    ],
  },
  "switzerland": {
    name: "Switzerland",
    flag: "🇨🇭",
    continent: "Europe",
    image: "/images/destinations/switzerland.jpg",
    overview: "Switzerland offers majestic Alpine scenery, pristine lakes, and world-class luxury destinations like Zurich, Geneva, and Zermatt. Apply effortlessly with our expert Schengen visa team.",
    processingMin: 5,
    processingMax: 12,
    visaTypes: [
      { name: "Schengen Tourist Visa", icon: "🏔️", price: 129, processing: "5–10 days", expeditedPrice: 219, expeditedDays: "3 days", description: "For holidays, winter sports, and visiting family in Switzerland.", requirements: ["Valid passport (6+ months validity)", "Schengen application form", "2 passport photos", "Travel insurance (€30k coverage)", "Hotel & train/flight bookings", "Proof of sufficient funds"] },
      { name: "Business Visa", icon: "💼", price: 159, processing: "5–10 days", expeditedPrice: 249, expeditedDays: "3 days", description: "For business conferences, banking summits, and corporate trips.", requirements: ["Valid passport", "Swiss company invitation letter", "Employment proof", "Travel insurance"] },
    ],
    faqs: [
      { question: "Is Switzerland in the Schengen zone?", answer: "Yes, Switzerland is an active member of the Schengen Area, allowing visa-free movement across member nations." },
    ],
  },
  "netherlands": {
    name: "Netherlands",
    flag: "🇳🇱",
    continent: "Europe",
    image: "/images/destinations/netherlands.jpg",
    overview: "Known for its iconic canals, tulip fields, and historic cities like Amsterdam, Rotterdam, and The Hague, the Netherlands is a top European destination. Let GO VISAS handle your Schengen application smoothly.",
    processingMin: 5,
    processingMax: 12,
    visaTypes: [
      { name: "Schengen Tourist Visa", icon: "🌷", price: 119, processing: "5–10 days", expeditedPrice: 199, expeditedDays: "3 days", description: "For leisure travel, museum visits, and seeing family.", requirements: ["Valid passport (6+ months validity)", "Schengen visa form", "2 photos", "Travel health insurance", "Accommodation confirmation", "Bank statements"] },
      { name: "Business Visa", icon: "💼", price: 149, processing: "5–10 days", expeditedPrice: 229, expeditedDays: "3 days", description: "For business trips and European corporate summits.", requirements: ["Valid passport", "Dutch company invitation", "Proof of employment", "Travel insurance"] },
    ],
    faqs: [
      { question: "How long before travel should I apply for Netherlands visa?", answer: "We recommend applying at least 3–4 weeks prior to your intended date of travel." },
    ],
  },
  "united-states": {
    name: "United States",
    flag: "🇺🇸",
    continent: "North America",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f04?w=1200&h=400&fit=crop",
    overview: "The United States is one of the most popular destinations for UK travellers. Whether you're visiting for tourism, business, or education, GO VISAS provides expert assistance for all US visa categories. Our team has extensive experience with the US embassy and consulate processes.",
    processingMin: 5,
    processingMax: 15,
    visaTypes: [
      { name: "Tourist Visa (B-2)", icon: "🏖️", price: 149, processing: "5–10 days", expeditedPrice: 249, expeditedDays: "3 days", description: "For leisure travel, holidays, and visiting family or friends.", requirements: ["Valid passport (6+ months validity)", "Passport-sized photo (5x5cm)", "Bank statements (last 3 months)", "Travel itinerary", "Hotel booking confirmation", "Return flight reservation", "Proof of ties to home country"] },
      { name: "Business Visa (B-1)", icon: "💼", price: 199, processing: "7–12 days", expeditedPrice: 349, expeditedDays: "3 days", description: "For business meetings, conferences, and commercial activities.", requirements: ["Valid passport (6+ months validity)", "Passport-sized photo (5x5cm)", "Letter of invitation from US company", "Proof of business ownership/employment", "Bank statements (last 6 months)", "Conference registration (if applicable)"] },
      { name: "Student Visa (F-1)", icon: "🎓", price: 179, processing: "10–15 days", expeditedPrice: null, expeditedDays: null, description: "For full-time academic studies at US institutions.", requirements: ["Valid passport (6+ months validity)", "I-20 form from university", "SEVIS fee receipt", "Academic transcripts", "English proficiency test results", "Financial proof (tuition + living expenses)", "Passport-sized photo (5x5cm)"] },
    ],
    faqs: [
      { question: "How long is a US tourist visa valid?", answer: "A US B-2 tourist visa is typically issued for 10 years with multiple entry, allowing stays of up to 6 months per visit." },
      { question: "Can I work on a tourist visa?", answer: "No, the B-2 tourist visa does not permit employment. You would need a separate work visa such as an H-1B or L-1." },
      { question: "Do I need travel insurance?", answer: "While not legally required, we strongly recommend comprehensive travel insurance for medical emergencies during your US visit." },
      { question: "What if my visa is denied?", answer: "If your visa is denied, we'll review the reasons and advise on whether a re-application is viable. Our 98% approval rate means denials are rare." },
      { question: "How far in advance should I apply?", answer: "We recommend applying at least 4–6 weeks before your planned travel date to allow for processing and any potential delays." },
    ],
  },
  "canada": {
    name: "Canada",
    flag: "🇨🇦",
    continent: "North America",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200&h=400&fit=crop",
    overview: "Canada welcomes millions of visitors each year. From the vibrant cities of Toronto and Vancouver to the stunning natural landscapes of Banff and Niagara Falls, Canada has something for everyone. GO VISAS helps with tourist, student, and business visa applications.",
    processingMin: 7,
    processingMax: 20,
    visaTypes: [
      { name: "Tourist Visa (TRV)", icon: "🏖️", price: 129, processing: "7–14 days", expeditedPrice: 229, expeditedDays: "5 days", description: "For tourism, visiting family, or short trips.", requirements: ["Valid passport (6+ months validity)", "Passport-sized photo", "Bank statements (last 3 months)", "Travel itinerary", "Proof of accommodation", "Return flight reservation"] },
      { name: "Student Visa (Study Permit)", icon: "🎓", price: 159, processing: "14–20 days", expeditedPrice: null, expeditedDays: null, description: "For studying at a Designated Learning Institution (DLI).", requirements: ["Valid passport", "Letter of acceptance from DLI", "Proof of financial support", "Language test results (IELTS/TEF)", "Medical exam results", "Police clearance certificate"] },
      { name: "Business Visa", icon: "💼", price: 149, processing: "7–14 days", expeditedPrice: 249, expeditedDays: "5 days", description: "For business trips, meetings, and conferences.", requirements: ["Valid passport", "Letter of invitation", "Proof of business ties", "Bank statements", "Travel itinerary"] },
    ],
    faqs: [
      { question: "Do I need an eTA or a visa?", answer: "UK citizens travelling by air need an Electronic Travel Authorization (eTA). Citizens of other countries may need a Temporary Resident Visa (TRV)." },
      { question: "How long can I stay in Canada?", answer: "Tourist visitors can typically stay for up to 6 months. The exact duration is determined by the border officer upon entry." },
      { question: "Can I extend my stay in Canada?", answer: "Yes, you can apply for an extension before your authorized stay expires. Applications should be submitted at least 30 days before your status expires." },
    ],
  },
};

// Fallback for slugs not in sample data
const defaultCountry = {
  name: "Destination",
  flag: "🌍",
  continent: "International",
  image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&h=400&fit=crop",
  overview: "Explore visa options for this destination. Contact our expert team for personalized guidance on your visa application.",
  processingMin: 5,
  processingMax: 20,
  visaTypes: [
    { name: "Tourist Visa", icon: "🏖️", price: 99, processing: "5–15 days", expeditedPrice: 199, expeditedDays: "3 days", description: "For leisure travel and holidays.", requirements: ["Valid passport", "Passport photo", "Bank statements", "Travel itinerary"] },
  ],
  faqs: [
    { question: "How long does processing take?", answer: "Standard processing takes 5–15 business days. Expedited options may be available." },
    { question: "What documents do I need?", answer: "Requirements vary by visa type. Generally you'll need a valid passport, photos, financial proof, and travel itinerary." },
  ],
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-[var(--radius-lg)] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-brand-navy pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed animate-fade-in">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function CountryDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const country = countryData[slug] || { ...defaultCountry, name: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[40vh] min-h-[320px]">
        <img src={country.image} alt={country.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <CountryFlag flag={country.flag} name={country.name} className="w-12 h-8 object-cover rounded shadow-lg border border-white/40" />
            <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">{country.continent}</Badge>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">{country.name}</h1>
          <div className="flex items-center gap-4 text-white/70 text-sm">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {country.processingMin}–{country.processingMax} days processing</span>
            <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> From £{country.visaTypes[0]?.price || 99}</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-brand-navy mb-4">Overview</h2>
            <p className="text-gray-600 leading-relaxed">{country.overview}</p>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-12 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-8">Available Visa Types</h2>
          <div className="space-y-6">
            {country.visaTypes.map((visa) => (
              <Card key={visa.name} className="border-0 shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    {/* Info Side */}
                    <div className="flex-1 p-6 lg:p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{visa.icon}</span>
                        <h3 className="text-xl font-bold text-brand-navy">{visa.name}</h3>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{visa.description}</p>

                      <div className="flex flex-wrap gap-4 mb-5">
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="w-4 h-4 text-brand-red" />
                          <span className="font-bold text-brand-navy text-lg">£{visa.price}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Clock className="w-4 h-4" />
                          {visa.processing}
                        </div>
                        {visa.expeditedPrice && (
                          <div className="flex items-center gap-2 text-sm">
                            <Zap className="w-4 h-4 text-amber-500" />
                            <span className="text-amber-600 font-medium">Expedited: £{visa.expeditedPrice} ({visa.expeditedDays})</span>
                          </div>
                        )}
                      </div>

                      <h4 className="text-sm font-semibold text-brand-navy mb-2">Requirements:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {visa.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Side */}
                    <div className="lg:w-64 bg-gray-50 p-6 lg:p-8 flex flex-col justify-center items-center gap-4 border-t lg:border-t-0 lg:border-l border-gray-100">
                      <div className="text-center">
                        <p className="text-sm text-muted mb-1">Starting from</p>
                        <p className="text-3xl font-bold text-brand-red">£{visa.price}</p>
                        <p className="text-xs text-muted">per applicant</p>
                      </div>
                      <Link href="/portal/apply" className="w-full">
                        <Button className="w-full gap-2">
                          Apply Now
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href="/contact" className="text-xs text-brand-red hover:underline">
                        Need help? Contact us
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {country.faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-brand-navy to-brand-navy-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Globe className="w-10 h-10 text-brand-red mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Ready to visit {country.name}?</h2>
          <p className="text-white/70 mb-8">Start your visa application today with GO VISAS. Our expert team will guide you through every step.</p>
          <Link href="/portal/apply">
            <Button size="lg" className="gap-2 shadow-lg shadow-red-500/30">
              <Plane className="w-5 h-5" />
              Start Your Application
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
