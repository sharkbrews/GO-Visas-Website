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
  Shield,
  Plane,
  HelpCircle,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface VisaServiceData {
  name: string;
  emoji: string;
  description: string;
  price: number;
  processing: string;
  expeditedPrice: number | null;
  expeditedDays: string | null;
  overview: string;
  requirements: string[];
  faqs: { question: string; answer: string }[];
}

const serviceDetails: Record<string, VisaServiceData> = {
  "tourist-visa": {
    name: "Tourist Visa",
    emoji: "🏖️",
    description: "For holidaymakers, tourists, and individuals visiting friends or family abroad.",
    price: 149,
    processing: "5–10 days",
    expeditedPrice: 249,
    expeditedDays: "3 days",
    overview: "Planning a vacation, visiting relatives, or taking a short holiday overseas? Our Tourist Visa service handles the entire application process for you. We assist in gathering document proofs, completing embassy schedules, and reviewing your application to secure maximum approval rates.",
    requirements: [
      "Valid passport (minimum 6 months validity from travel date)",
      "Digital passport-sized photograph (taken against a white background)",
      "Proof of financial sufficiency (recent 3 months bank statements)",
      "Detailed travel itinerary (including round-trip flight reservations)",
      "Hotel reservation or host invitation letter outlining accommodation details",
      "Employment status proof (payslips or official leave letter)",
    ],
    faqs: [
      { question: "How long is a tourist visa typically valid?", answer: "Validity varies by destination. Many countries offer short-stay tourist visas valid for 30 to 90 days. Destinations like the US offer 10-year multiple-entry visas allowing stays of up to 6 months per visit." },
      { question: "Can I extend my tourist visa while abroad?", answer: "Some countries allow tourist visa extensions if applied for before expiry, while others mandate exiting the country. Our support team can assist you based on your specific destination." },
      { question: "Do children require separate tourist visas?", answer: "Yes, every traveller, regardless of age, must have a valid passport and their own visa application or approval letter." },
    ],
  },
  "business-visa": {
    name: "Business Visa",
    emoji: "💼",
    description: "For business trips, meetings, conferences, commercial ventures, and corporate negotiations.",
    price: 199,
    processing: "7–12 days",
    expeditedPrice: 349,
    expeditedDays: "3 days",
    overview: "Travelling abroad for commercial engagements, client meetings, corporate summits, or contract negotiations? Our Business Visa service ensures a seamless journey. We specialize in draft evaluations, invitation vetting, and coordination with foreign embassies to expedite your corporate business visas.",
    requirements: [
      "Valid passport with at least two blank pages",
      "Two recent passport photographs matching embassy specifications",
      "Official invitation letter from the host company stating trip purpose and durations",
      "Company support letter from your employer confirming job role, salary, and trip financing",
      "Conference/Event registration confirmation (if attending an industry event)",
      "Proof of travel insurance covering medical emergencies abroad",
    ],
    faqs: [
      { question: "What is the difference between a business visa and a work visa?", answer: "A business visa is for non-remunerative activities (meetings, negotiations, attending events) for a short duration. A work visa is required if you are taking up direct employment or being paid by an entity in the destination country." },
      { question: "Can I bring my family on a business visa?", answer: "Generally, dependents cannot join on a business visa unless they apply for separate tourist visas for the same travel duration." },
    ],
  },
  "student-visa": {
    name: "Student Visa",
    emoji: "🎓",
    description: "For academic studies, university programs, vocational courses, and exchange programs.",
    price: 179,
    processing: "10–15 days",
    expeditedPrice: null,
    expeditedDays: null,
    overview: "Enrolled in an overseas university, language school, or academic program? A Student Visa is crucial for your studies. GO VISAS provides guided pathways to secure your study permits, compliance documents (such as I-20 or CAS), and preparing you for potential consular interview steps.",
    requirements: [
      "Valid passport and recent biometric photos",
      "Official Letter of Acceptance (LOA) or CAS from a licensed educational institution",
      "Proof of funds to cover annual tuition fees and living costs (bank statements or sponsor letters)",
      "Certificates of previous academic qualifications and transcripts",
      "Language test results (such as IELTS or TOEFL, if required)",
      "Medical examination report and police clearance certificate (varies by destination)",
    ],
    faqs: [
      { question: "Can I work part-time on a student visa?", answer: "Many destinations (like the UK, Canada, and Australia) allow students to work part-time (usually up to 20 hours per week) during semesters and full-time during holidays. The USA restricts off-campus work without specific authorization." },
      { question: "How early should I apply for a student visa?", answer: "We advise starting the student visa process at least 2 to 3 months before your course start date to account for academic term review peaks." },
    ],
  },
  "family-visa": {
    name: "Family Visa",
    emoji: "👨‍👩‍👧‍👦",
    description: "For individuals joining spouses, children, or immediate relatives residing abroad.",
    price: 249,
    processing: "15–30 days",
    expeditedPrice: null,
    expeditedDays: null,
    overview: "Reunite with your family members abroad. Whether you are joining a spouse, partner, parent, or child, our Family Visa service provides thorough coordination to build a rock-solid case. We ensure all relationship verifications and host status requirements are meticulously compiled.",
    requirements: [
      "Applicant and Sponsor passports & civil documents",
      "Certified relationship proof (marriage certificate, birth certificates)",
      "Sponsor's proof of legal status in the destination country (citizenship or residency card)",
      "Sponsor's proof of income & employment to satisfy financial thresholds",
      "Accommodation proof confirming adequate space for family cohabitation",
      "English language proficiency certificate (if applicable for citizenship/residency integration)",
    ],
    faqs: [
      { question: "How long does a family reunion visa process take?", answer: "Family visas involve in-depth background and status verifications. Processing typically ranges from 15 to 30 days but can take longer depending on embassy workloads." },
      { question: "Does a family visa grant work rights?", answer: "In most cases, spouse and partner visas grant full work rights in the host country, but it depends on the visa sub-category. Our experts will outline this during evaluation." },
    ],
  },
  "medical-visa": {
    name: "Medical Visa",
    emoji: "🏥",
    description: "For patients travelling abroad for specialized medical treatments, surgeries, or consultations.",
    price: 159,
    processing: "3–7 days",
    expeditedPrice: 259,
    expeditedDays: "2 days",
    overview: "Seeking medical treatments, checkups, or surgeries in an overseas clinic? Our Medical Visa service is optimized for speed. We understand the urgency of healthcare travel and prioritize files to coordinate rapid appointments and emergency visa clearances.",
    requirements: [
      "Valid passport & patient record summaries",
      "Official medical letter from your local specialist indicating need for overseas treatment",
      "Acceptance letter from the destination hospital confirming treatment schedule and costs",
      "Detailed financial proof showing sufficient funds to cover all medical and accommodation costs",
      "Proof of payment or prepayment arrangements made with the destination clinic",
    ],
    faqs: [
      { question: "Can a medical companion travel with me?", answer: "Yes, most medical visas allow one or two medical escorts/companions to accompany the patient. They must apply as medical companions alongside the primary patient." },
      { question: "What happens if treatment exceeds the visa duration?", answer: "Embassy representatives can coordinate in-country medical extensions if accompanied by official documentation from the treating hospital." },
    ],
  },
  "transit-visa": {
    name: "Transit Visa",
    emoji: "✈️",
    description: "For passengers passing through foreign airports or country borders en route to destinations.",
    price: 59,
    processing: "2–4 days",
    expeditedPrice: 99,
    expeditedDays: "1 day",
    overview: "Connecting through an international airport hub that requires an airport transit visa (DATV) or planning a brief layover step? Our Transit Visa service handles application filings and booking checks so you pass border controls smoothly without layover friction.",
    requirements: [
      "Valid passport with onward travel validity",
      "Valid visa or entry permit for your final destination country",
      "Confirmed flight tickets showing layover itinerary and final destination departure details",
      "Sufficient funds proof for the duration of the airport/layover transit",
    ],
    faqs: [
      { question: "Do I always need a transit visa for layovers?", answer: "It depends on your nationality, destination transit airport rules, and layover durations. Some airports allow visa-free transit within transit zones for up to 24 hours. Others require a visa. We will check this for you." },
      { question: "Can I leave the airport transit area on a transit visa?", answer: "Airport transit visas do not allow exiting the airport transit area. If you plan to leave the airport (e.g. overnight stay), you will need a visitor/transit land visa." },
    ],
  },
};

const defaultService: VisaServiceData = {
  name: "Visa Service",
  emoji: "🌍",
  description: "Comprehensive visa application assistance for your destination.",
  price: 129,
  processing: "5–15 days",
  expeditedPrice: 229,
  expeditedDays: "3 days",
  overview: "Get expert assistance for your visa application process. GO VISAS provides full support, reviews your documents, and submits your application to minimize rejection risks.",
  requirements: [
    "Valid passport (6+ months validity)",
    "Passport-sized photograph",
    "Proof of financial support (bank statements)",
    "Flight bookings & travel itinerary",
  ],
  faqs: [
    { question: "How does the visa service work?", answer: "Select your destination, complete our online form, upload your documents, and complete payment. Our experts review the file and coordinate submission with the embassy." },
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

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = serviceDetails[slug] || {
    ...defaultService,
    name: slug
      ? slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
      : "Visa Service",
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />
        <div className="absolute bottom-[-100px] right-[-50px] w-96 h-96 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{service.emoji}</span>
            <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">Official Visa Category</Badge>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">{service.name}</h1>
          <div className="flex items-center gap-4 text-white/70 text-sm mt-3">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {service.processing} average</span>
            <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" /> Service fee from £{service.price}</span>
          </div>
        </div>
      </section>

      {/* Content grid */}
      <section className="py-16 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left side info */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Overview */}
              <Card className="border-0 shadow-sm bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-brand-navy mb-4">Service Overview</h2>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {service.overview}
                </p>
              </Card>

              {/* Requirements */}
              <Card className="border-0 shadow-sm bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-brand-navy mb-4">Required Documents Checklist</h2>
                <p className="text-sm text-muted mb-6">These are the standard required documents. Depending on your nationality and destination, supplementary items may be requested.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.requirements.map((req, i) => (
                    <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium text-brand-navy">{req}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* FAQs */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-brand-navy">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, i) => (
                    <FAQItem key={i} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right side CTA panel */}
            <div className="space-y-6">
              
              {/* Pricing details */}
              <Card className="border-0 shadow-md bg-white overflow-hidden sticky top-24">
                <div className="bg-brand-navy p-6 text-center text-white">
                  <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Standard Package</p>
                  <p className="text-4xl font-extrabold">£{service.price}</p>
                  <p className="text-xs text-white/60 mt-1">per application + embassy fees</p>
                </div>
                <CardContent className="p-6 space-y-6">
                  
                  {/* Processing specs */}
                  <div className="space-y-3.5 text-sm border-b border-gray-100 pb-5">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Standard Processing</span>
                      <span className="font-semibold text-brand-navy">{service.processing}</span>
                    </div>
                    {service.expeditedPrice && (
                      <div className="flex justify-between items-center bg-amber-50 p-2.5 rounded-lg border border-amber-100">
                        <div className="flex items-center gap-1.5 text-amber-800 font-medium">
                          <Zap className="w-4 h-4 text-amber-500" />
                          <span>Expedited Priority</span>
                        </div>
                        <span className="font-bold text-amber-700">£{service.expeditedPrice} ({service.expeditedDays})</span>
                      </div>
                    )}
                  </div>

                  {/* Included features */}
                  <div className="space-y-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">✓ Professional form validation & checks</div>
                    <div className="flex items-center gap-2">✓ Secure passport & documents vault</div>
                    <div className="flex items-center gap-2">✓ Real-time SMS & email status timeline</div>
                    <div className="flex items-center gap-2">✓ Consular interview prep & scheduling</div>
                  </div>

                  <Link href="/portal/apply" className="block w-full">
                    <Button className="w-full h-11 gap-2 text-sm shadow-lg shadow-red-500/20">
                      <Plane className="w-4 h-4" />
                      Apply for {service.name}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>

                  <div className="text-center pt-2 border-t border-gray-100">
                    <Link href="/contact" className="text-xs text-brand-red font-semibold hover:underline">
                      Have questions? Speak to an expert
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Safety badge */}
              <Card className="border-0 shadow-sm bg-white p-6 text-center">
                <Shield className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold text-brand-navy mb-1 text-sm">Secure Application</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Your payment is processed securely by Stripe. Document uploads are stored using bank-grade AES-256 encryption.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
