"use client";

import Link from "next/link";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import {
  FileText,
  ShieldCheck,
  Building2,
  Scale,
  Clock,
  AlertTriangle,
  Mail,
  Phone,
  CheckCircle2,
  Truck,
  DollarSign,
  HelpCircle,
  Briefcase,
  Compass,
  ArrowRight,
  Info,
} from "lucide-react";

const termsSections = [
  { id: "section-1", title: "1. Parties and Scope" },
  { id: "section-2", title: "2. Services and Ordering" },
  { id: "section-3", title: "3. Application Procedure" },
  { id: "section-4", title: "4. Submission of Documentation" },
  { id: "section-5", title: "5. Obtaining Your Visa" },
  { id: "section-6", title: "6. Delivery & Dispatch" },
  { id: "section-7", title: "7. Additional Services" },
  { id: "section-8", title: "8. Fees & Non-Refundability" },
  { id: "section-9", title: "9. Warnings and Disclaimers" },
  { id: "section-10", title: "10. Limitation of Liability" },
  { id: "section-11", title: "11. Claims Period" },
  { id: "section-12", title: "12. General & Governing Law" },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-[#002868] via-[#001f52] to-[#001030] pt-32 pb-20 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium mb-6">
            <Scale className="w-4 h-4 text-[#C8102E]" />
            <span>Customer Service Agreement</span>
            <span className="text-white/40">•</span>
            <span className="text-white/80">Governed by English Law</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 max-w-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl leading-relaxed">
            Welcome to Go Visas! Thank you for choosing us to assist with your travel visa and document needs. 
            Here is a clear, comprehensive, and transparent guide to our terms of service.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/70">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <Building2 className="w-4 h-4 text-white/60" /> GO Visas UK Limited, London, SE 18 5JH
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <Scale className="w-4 h-4 text-white/60" /> Courts of England and Wales
            </span>
          </div>
        </div>
      </section>

      {/* Layout with Sticky TOC and Detailed Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#002868]" /> Table of Contents
                  </h3>
                  <nav className="space-y-1">
                    {termsSections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="block px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#002868] hover:bg-slate-50 rounded-lg transition-colors leading-snug"
                      >
                        {sec.title}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Important Highlights Card */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4 text-xs text-slate-600">
                  <h4 className="font-bold text-[#002868] text-sm uppercase tracking-wider">
                    Key Highlights at a Glance
                  </h4>
                  <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100">
                    <strong className="text-[#002868] block mb-1">Cooling-Off Exceptions</strong>
                    Due to expedited processing, urgent work commences immediately upon instruction.
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100">
                    <strong className="text-amber-900 block mb-1">Consumer Liability Cap</strong>
                    Direct liability for consumers is limited to £250 as set out in Section 10.
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-slate-800 block mb-1">1-Month Claims Window</strong>
                    Formal claims must be submitted within 30 days of completion.
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column: Full Detailed Content */}
            <div className="lg:col-span-8 space-y-8">
              {/* Introduction Box */}
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <h2 className="text-2xl font-bold text-[#002868] mb-3">Welcome to Go Visas!</h2>
                <p className="text-slate-600 leading-relaxed">
                  Thanks for choosing us to help with your travel visa needs. Below is a detailed, structured, yet easy-to-understand explanation of our mutual obligations, processing guidelines, service fees, and terms of engagement.
                </p>
              </div>

              {/* Section 1 */}
              <div id="section-1" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Parties and Scope</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Who We Are</div>
                    <div className="font-bold text-slate-900 text-base mb-1">GO Visas UK Limited</div>
                    <div className="text-slate-600">Location: London, SE 18 5JH, United Kingdom</div>
                    <div className="text-slate-600 text-xs mt-1">Website: govisas.co.uk</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Who You Are</div>
                    <div className="font-bold text-slate-900 text-base mb-1">Our Valued Customer</div>
                    <div className="text-slate-600">
                      Whether you are an individual consumer or a commercial corporate entity, these terms apply to you.
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-900">Applicable Laws:</strong> If you are a consumer, you may have specific statutory rights under consumer legislation, including the UK Consumer Contracts Regulations. If you are ordering on behalf of a business, you represent and warrant that you possess full authority to bind that business entity.
                  </p>
                  <p>
                    <strong className="text-slate-900">Governing Documents:</strong> These Terms &amp; Conditions, together with our website service specifications (govisas.co.uk) and our Privacy Policy, govern all transactions and override any customer-provided terms, even if not explicitly rejected.
                  </p>
                  <p>
                    <strong className="text-slate-900">Changes:</strong> Terms may be updated periodically without prior individual notice. The version in effect at the exact timestamp you place or modify an order will govern that respective order.
                  </p>
                </div>
              </div>

              {/* Section 2 */}
              <div id="section-2" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Services and Ordering</h3>
                </div>

                <div className="space-y-4 text-sm text-slate-600 mb-6">
                  <div>
                    <h4 className="font-bold text-[#002868] text-base mb-1">What We Do</h4>
                    <p className="leading-relaxed">
                      We guide you on the necessary documents and forms required for travel visas and travel documentation, assist you in completing required declarations accurately, pre-audit dossiers, and submit or coordinate appointments with relevant consular authorities.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-[#002868] text-base mb-1">Ordering Process &amp; Formation of Contract</h4>
                    <p className="leading-relaxed mb-2">
                      By placing an order via our platform or through an authorized representative, you agree to these terms. You have the opportunity to review and correct any details before final submission.
                    </p>
                    <p className="leading-relaxed">
                      Upon order placement, you will receive an automated acknowledgement email. Subsequently, when documentation is verified and approved for processing, we issue a confirmation email titled <strong>&quot;Your Order Has Been Received&quot;</strong>, which forms the binding contract between the parties.
                    </p>
                  </div>
                </div>

                {/* Consumer Rights / 14-day notice callout */}
                <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200/80">
                  <div className="flex items-center gap-2 font-bold text-amber-950 mb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Consumer Rights &amp; Cooling-Off Period Notice</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    Under the Consumer Contracts Regulations, consumers in the UK ordinarily possess a 14-day statutory cooling-off cancellation window.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong>Exceptions for Expedited Services:</strong> Given the time-sensitive and urgent nature of international travel visas, we typically begin performance immediately upon receipt of payment and/or submission of documentation. By instructing Go Visas, you expressly request immediate performance and acknowledge that you may lose the benefit of the cooling-off cancellation right once performance has begun, and remain liable for work and administrative costs incurred up to any notice of cancellation.
                  </p>
                </div>
              </div>

              {/* Section 3 */}
              <div id="section-3" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Procedure &amp; Variability</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3 text-sm">
                  Visa requirements, eligibility criteria, and fee schedules vary substantially depending on nationality, country of residence, gender, age, profession, previous travel history, and destination sovereign rules.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Consular requirements and processing rules are subject to change without warning by issuing authorities. Go Visas undertakes reasonable efforts to inform applicants promptly of any official adjustments impacting their pending applications.
                </p>
              </div>

              {/* Section 4 */}
              <div id="section-4" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    4
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Submission of Documentation</h3>
                </div>

                <div className="space-y-4 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-900">Checklist &amp; Receipt:</strong> Applicants must consult the checklist specified for their visa route and supply complete documentation. Once received, Go Visas confirms receipt by email.
                  </p>
                  <p>
                    <strong className="text-slate-900">Specific Requests Only:</strong> Go Visas processes solely the visas explicitly contracted and requested by the client. We assume no responsibility for unrequested transit visas, layovers, or onward travel permissions.
                  </p>
                  <p>
                    <strong className="text-slate-900">Right to Decline:</strong> Go Visas reserves the sovereign business right to decline any application at its absolute discretion without obligation to specify reasons.
                  </p>
                </div>
              </div>

              {/* Section 5 */}
              <div id="section-5" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    5
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Obtaining Your Visa</h3>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-4 text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#002868] block mb-1">Immediate Verification:</strong>
                  Upon receiving returned passports and travel documents (whether from Go Visas or directly from the consulate/VAC), the applicant must immediately inspect the visa vignettes to verify that names, dates of validity, entry counts, and travel categories are accurate. Any discrepancies must be reported to Go Visas immediately in writing.
                </div>

                <div className="p-4 rounded-xl bg-red-50/60 border border-red-200/70 text-xs sm:text-sm text-red-950 leading-relaxed">
                  <strong>Consular Authority Final Say:</strong> Visa issuance is within the sovereign discretion of the respective embassy or immigration authority. Immigration border officers possess final authority regarding territorial entry. Go Visas cannot guarantee visa issuance, validity periods, or turnaround timelines. <strong>Applicants are strongly cautioned not to purchase non-refundable flight tickets or accommodations until all visas are securely in hand.</strong>
                </div>
              </div>

              {/* Section 6 */}
              <div id="section-6" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    6
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Delivery &amp; Dispatch</h3>
                </div>
                <div className="space-y-3 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-900">Digital Pack Default:</strong> Completed applications, appointment letters, and instructions are dispatched as a digital document pack via secure email unless physical courier delivery is requested.
                  </p>
                  <p>
                    <strong className="text-slate-900">Postal / Courier Delivery:</strong> Where physical delivery is contracted, separate shipping charges apply. Courier carriers operate under their own independent terms; Go Visas is not liable for carrier transit delays, lost packages, or severe weather disruption.
                  </p>
                </div>
              </div>

              {/* Section 7 */}
              <div id="section-7" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    7
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Additional Services</h3>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm mb-3">
                  Go Visas provides supplementary services including Premium Appointment Sourcing, Digital Photo Processing, Passport Replacement Support, Pre-Check Services, Legalization, Invitation Letter guidance, and Visa Tracking Widgets. Specific service descriptions on our portal form part of these terms.
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-600">
                  <strong className="text-slate-900">Medical Testing / Fit to Fly Partners:</strong> Where partner referrals (such as Doctors Clinic Group Limited) are facilitated, testing services are governed by the partner&apos;s independent clinical terms. Go Visas accepts no liability for clinical results, delayed certifications, or third-party clinic operational defaults.
                </div>
              </div>

              {/* Section 8 */}
              <div id="section-8" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    8
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Fees &amp; Non-Refundability</h3>
                </div>

                <div className="space-y-3 text-sm text-slate-600 mb-4">
                  <p>
                    <strong className="text-slate-900">Fee Inclusions:</strong> Fees payable to Go Visas are published on our website and include applicable taxes, alongside disbursements paid to issuing bodies or couriers where explicitly specified.
                  </p>
                  <p>
                    <strong className="text-slate-900">Non-Refundability upon Submission:</strong> Once an application dossier has been submitted to an issuing authority or VAC, our service fee is strictly non-refundable. Consular and government fees paid to authorities are likewise non-refundable.
                  </p>
                  <p>
                    <strong className="text-slate-900">Reapplication Charges:</strong> If an application is rejected or cancelled due to inaccurate or missing applicant disclosures, an additional re-processing administrative fee of £75 plus applicable consular charges will be assessed to resubmit.
                  </p>
                  <p>
                    <strong className="text-slate-900">Electronic Authorizations (ETA / ESTA):</strong> Fees paid cover application submission only; appeal processing is excluded and fees are non-refundable regardless of outcome.
                  </p>
                  <p>
                    <strong className="text-slate-900">Cancellations:</strong> Order cancellations prior to submission are subject to administrative deductions as set out in our{" "}
                    <Link href="/cancellation-policy" className="text-[#002868] font-semibold underline hover:text-[#C8102E]">
                      Cancellation Policy
                    </Link>{" "}
                    (£35 before slot booking, £75 after slot booking).
                  </p>
                </div>
              </div>

              {/* Section 9 */}
              <div id="section-9" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    9
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Warnings and Disclaimers</h3>
                </div>

                <div className="space-y-3 text-sm text-slate-600 mb-4">
                  <p>
                    Go Visas operates as an independent consultancy and is not an embassy, consulate, or government department. We cannot issue visas or guarantee that any authority will approve a permit.
                  </p>
                  <p>
                    <strong className="text-slate-900">Customer Responsibility:</strong> Go Visas cannot be held liable for delays or refusals arising from:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 text-xs sm:text-sm">
                    <li>Incorrect, contradictory, or fraudulent applicant disclosures;</li>
                    <li>Incomplete, damaged, or unverified supporting financial or civil records;</li>
                    <li>Consular backlogs, strikes, unannounced embassy holidays, or system outages;</li>
                    <li>Failure to maintain at least six (6) months of passport validity following planned trip conclusion.</li>
                  </ul>
                </div>
              </div>

              {/* Section 10 */}
              <div id="section-10" className="bg-white rounded-2xl p-8 border-2 border-[#002868]/20 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868] text-white font-bold text-sm flex items-center justify-center">
                    10
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Limitation of Liability</h3>
                </div>

                <div className="space-y-4 text-sm text-slate-600">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-slate-900 block mb-1">Item Loss / Passport Damage:</strong>
                    In the event that an applicant&apos;s physical passport or document is lost, misplaced, or damaged while in our physical custody due to our proven negligence, Go Visas&apos;s liability is strictly limited to the basic replacement fee of that item. We bear no liability for items lost in transit with third-party couriers or consular archives.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-slate-900 block mb-1">Commercial / Non-Consumer Applicants:</strong>
                    To the maximum extent permitted by applicable law, Go Visas excludes all indirect, consequential, or punitive damages (including loss of profits, canceled airline tickets, missed holiday reservations, or business opportunity losses). Total liability is strictly capped at the service fees paid by the client.
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
                    <strong className="text-[#002868] block mb-1">Consumer Liability Cap:</strong>
                    For individual consumers, our total liability for losses or damages directly resulting from our service is capped at <strong>£250</strong>. Nothing in these terms excludes liability for death or personal injury caused by our negligence, fraud, or statutory consumer protections that cannot be excluded by law.
                  </div>
                </div>
              </div>

              {/* Section 11 & 12 */}
              <div className="space-y-6">
                <div id="section-11" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-5 h-5 text-[#002868]" />
                    <h3 className="text-xl font-bold text-[#002868]">11. Claims Period</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-2">
                    Any formal claims or notifications regarding our services must be submitted in writing to Go Visas within <strong>one (1) month</strong> from completion of work, delivery of the travel document, or from the initial order date if delivery was not effected.
                  </p>
                  <p className="text-xs text-slate-500">
                    Following the expiration of this 30-day notice window, Go Visas shall have no liability for rectifications or monetary compensation.
                  </p>
                </div>

                <div id="section-12" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                  <div className="flex items-center gap-3 mb-3">
                    <Scale className="w-5 h-5 text-[#002868]" />
                    <h3 className="text-xl font-bold text-[#002868]">12. General Provisions &amp; Governing Law</h3>
                  </div>
                  <div className="space-y-3 text-sm text-slate-600">
                    <p>
                      <strong className="text-slate-900">Entire Agreement:</strong> These terms represent the entire agreement between Go Visas and the customer and supersede all prior negotiations, representations, or oral statements.
                    </p>
                    <p>
                      <strong className="text-slate-900">Force Majeure:</strong> Go Visas shall not be held liable for any delay or failure in performance resulting from events beyond its reasonable control, including war, government travel bans, pandemic restrictions, postal strikes, embassy emergency shutdowns, or natural disasters.
                    </p>
                    <p>
                      <strong className="text-slate-900">Third-Party Rights:</strong> No provisions of this agreement confer any enforceable rights upon third parties under the Contracts (Rights of Third Parties) Act 1999.
                    </p>
                    <p>
                      <strong className="text-slate-900">Governing Law:</strong> This agreement and any disputes or claims arising out of it shall be governed by and construed in accordance with the <strong>laws of England and Wales</strong>. Both parties submit to the exclusive jurisdiction of the English courts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Support Callout */}
              <div className="bg-gradient-to-br from-[#002868] to-[#001844] rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">Questions about these Terms?</h3>
                  <p className="text-white/80 text-sm max-w-xl mb-6">
                    Our compliance and customer service teams are available to provide clear guidance regarding requirements, fees, and procedures.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="mailto:office@govisas.co.uk"
                      className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D24] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md text-sm"
                    >
                      <Mail className="w-4 h-4" />
                      Email Compliance Team
                    </a>
                    <a
                      href="tel:+447875743834"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm border border-white/20"
                    >
                      <Phone className="w-4 h-4" />
                      +44 787 5743 834
                    </a>
                    <Link
                      href="/privacy-policy"
                      className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium ml-auto"
                    >
                      View Privacy Policy <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
