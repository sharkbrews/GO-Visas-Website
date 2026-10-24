"use client";

import Link from "next/link";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import {
  FileText,
  CalendarCheck,
  AlertTriangle,
  Clock,
  Building2,
  Mail,
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  FileCheck2,
  Banknote,
  Receipt,
  Phone,
} from "lucide-react";

export default function CancellationPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-[#002868] via-[#001f52] to-[#001030] pt-32 pb-20 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium mb-6">
            <Receipt className="w-4 h-4 text-[#C8102E]" />
            <span>Billing &amp; Customer Protection</span>
            <span className="text-white/40">•</span>
            <span className="text-white/80">Effective Date: 24 October 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 max-w-4xl">
            Go Visas Cancellation Policy
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl leading-relaxed">
            Go Visas Ltd provides visa, passport, OCI, and related application support services. 
            We understand circumstances change; this policy outlines our transparent fee structure 
            and administrative charges.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/70">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <Building2 className="w-4 h-4 text-white/60" /> Go Visas Ltd, London, UK
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <ShieldAlert className="w-4 h-4 text-white/60" /> Governed under UK Commercial Law
            </span>
          </div>
        </div>
      </section>

      {/* Quick Summary Cards (The £35 vs £75 Comparison) */}
      <section className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 hover:border-[#002868]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#002868] flex items-center justify-center font-bold mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Before Slot Booking
            </div>
            <div className="text-2xl font-black text-[#002868] mb-2 flex items-baseline gap-1.5">
              £35 <span className="text-xs font-normal text-slate-500">Admin charge</span>
            </div>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              If requested <strong>before</strong> an appointment slot is booked with the VAC, Embassy, or Consulate. Balance refunded.
            </p>
            <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
              Covers file creation, document audit &amp; initial consultation.
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border-2 border-[#002868]/30 relative hover:border-[#002868] transition-all">
            <div className="absolute -top-3 right-5 bg-[#002868] text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
              Confirmed Slot
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-4">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              After Slot Booking
            </div>
            <div className="text-2xl font-black text-[#002868] mb-2 flex items-baseline gap-1.5">
              £75 <span className="text-xs font-normal text-slate-500">Admin charge</span>
            </div>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              If requested <strong>after</strong> Go Visas books an appointment or submission slot with the relevant authority.
            </p>
            <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
              Covers slot fees, dossier compilation &amp; submission readiness.
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 hover:border-red-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#C8102E] flex items-center justify-center font-bold mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Post-Submission
            </div>
            <div className="text-2xl font-black text-[#C8102E] mb-2 flex items-baseline gap-1.5">
              Non-Refundable
            </div>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Once your dossier is submitted to the Embassy, VAC, or Consulate, service fees cannot be refunded.
            </p>
            <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
              Third-party embassy/courier fees are subject to consular terms.
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction Card */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm mb-8">
            <h2 className="text-xl font-bold text-[#002868] mb-3">Overview &amp; Purpose</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              At <strong>Go Visas Ltd</strong>, we provide visa, passport, OCI, and related application support services to individual and corporate clients.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We understand that circumstances may change and that a client may need to cancel their application or service after placing an order with us. Our cancellation policy is designed to cover the administrative work, professional resources, and operational costs incurred by Go Visas in processing an application.
            </p>
          </div>

          {/* Detailed Policy Sections */}
          <div className="space-y-6">
            {/* Section 1 */}
            <div id="section-1" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  1
                </span>
                <h3 className="text-xl font-bold text-[#002868]">
                  Cancellation Before Appointment Booking
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                If a client requests cancellation <strong>before</strong> an appointment or slot has been booked with the relevant Visa Application Centre (VAC), Embassy, Consulate, Passport Centre, or other relevant authority, Go Visas will refund the balance of the amount paid after deducting a <strong>£35 cancellation and administration charge</strong>.
              </p>
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  The £35 charge covers administrative work already undertaken, including:
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Initial review of the client&apos;s requirements and submitted documentation;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Client communication, advisory consultations, and email correspondence;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Creation and administrative setup of the application dossier file;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Initial application preparation and form pre-population;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Administrative and specialist processing time incurred by our operations team; and</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Other reasonable work undertaken in connection with the application.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div id="section-2" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  2
                </span>
                <h3 className="text-xl font-bold text-[#002868]">
                  Cancellation After Appointment Booking
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                If a client requests cancellation <strong>after</strong> Go Visas has booked an appointment or submission slot with the relevant Visa Application Centre, Embassy, Consulate, Passport Centre, or other authority, a <strong>£75 cancellation and administration charge</strong> will be deducted from any refundable amount.
              </p>
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 mb-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  The £75 charge reflects additional work and costs incurred by this stage, including:
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Appointment or slot booking costs paid to the relevant centre or portal;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Administrative charges associated with monitoring and arranging the appointment;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Full preparation, compilation, and completion of the application file;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Rigorous document checking and compliance processing undertaken by our team;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Time spent preparing the client for biometric submission; and</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
                    <span>Other reasonable administrative work and expenses incurred in processing the case.</span>
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs sm:text-sm text-amber-900 leading-relaxed">
                <strong>Important note on non-refundable charges:</strong> Where a fee or charge paid directly to a third party (such as a Visa Application Centre, Embassy, Consulate, courier provider, or software platform) is non-refundable, that amount will also be deducted from any refund due to the client.
              </div>
            </div>

            {/* Section 3 */}
            <div id="section-3" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  3
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Third-Party Fees</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Go Visas may make disbursements or payments to third parties on behalf of a client, including Visa Application Centres (e.g., VFS Global, TLScontact, BLS), Embassies, Consulates, government departments, courier companies, and translation services.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Third-party fees are governed entirely by the refund and cancellation policies of the respective organisation. Where such fees have already been remitted and are non-refundable, Go Visas cannot guarantee their recovery and the non-refundable amount will be deducted from any refund due.
              </p>
            </div>

            {/* Section 4 */}
            <div id="section-4" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  4
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Work Already Completed</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Cancellation of an application does not automatically entitle the client to a full refund.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Where Go Visas has already carried out substantial work on an application—including document review, form completion, application preparation, appointment booking, or bespoke advisory processing—the applicable cancellation charge (£35 or £75) will be deducted strictly in accordance with this policy.
              </p>
            </div>

            {/* Section 5 */}
            <div id="section-5" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#C8102E]/10 text-[#C8102E] font-bold text-sm flex items-center justify-center">
                  5
                </span>
                <h3 className="text-xl font-bold text-[#002868]">No Refund After Submission</h3>
              </div>
              <div className="p-4 rounded-xl bg-red-50/60 border border-red-200/80 text-sm text-red-950 mb-4 leading-relaxed">
                Once an application has been submitted to the relevant Visa Application Centre, Embassy, Consulate, Passport Centre, or other issuing authority, the Go Visas service is considered to have been <strong>substantially completed</strong>.
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Accordingly, service fees are <strong>strictly non-refundable</strong> after submission has taken place.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Any government, Embassy, Consulate, Visa Application Centre, or third-party fees are also subject to the refund rules of the relevant authority and are not refundable by Go Visas where they have already been paid and are non-refundable.
              </p>
            </div>

            {/* Section 6 */}
            <div id="section-6" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  6
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Client-Requested Changes or Delays</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                If a client requests a change to an application, appointment slot, or service after processing has commenced, additional charges may apply where the change results in further administrative work, appointment rebooking costs, or third-party portal fees.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Clients are responsible for providing accurate and complete information and documents within the timeframe requested by Go Visas. Delays caused by the client may affect appointment availability and overall processing times.
              </p>
            </div>

            {/* Section 7 */}
            <div id="section-7" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  7
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Refund Processing</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Where a refund is due, Go Visas will process the refund after deducting the applicable cancellation charge (£35 or £75) and any non-refundable third-party fees or incurred costs.
              </p>
              <p className="text-slate-600 leading-relaxed mb-3">
                Refunds will normally be made to the <strong>original payment method</strong> used by the client, unless otherwise mutually agreed in writing.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Please allow a reasonable banking processing window (typically 5 to 10 working days, depending on your card issuer or banking institution) for refunds to reflect in the client&apos;s account.
              </p>
            </div>

            {/* Section 8 */}
            <div id="section-8" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  8
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Corporate Clients</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Unless otherwise agreed in writing, this Cancellation Policy applies equally to individual and corporate clients.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Where a corporate client has entered into a separate Master Service Agreement (MSA), commercial terms, or customized payment terms with Go Visas, those specific written terms will take precedence where they expressly address cancellation or refunds.
              </p>
            </div>

            {/* Section 9 */}
            <div id="section-9" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  9
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Written Cancellation Request</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                All cancellation requests <strong>must be submitted in writing</strong> by email to{" "}
                <a href="mailto:office@govisas.co.uk" className="text-[#002868] font-semibold underline hover:text-[#C8102E]">
                  office@govisas.co.uk
                </a>{" "}
                or through another official communication channel approved by Go Visas.
              </p>
              <p className="text-slate-600 leading-relaxed">
                The applicable cancellation charge will be determined strictly based on the status of the application at the timestamp Go Visas receives the written cancellation notice.
              </p>
            </div>

            {/* Section 10 */}
            <div id="section-10" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                  10
                </span>
                <h3 className="text-xl font-bold text-[#002868]">Important Note &amp; Disclaimer</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-3">
                Visa, passport, OCI, and other immigration-related applications are subject to the independent rules, requirements, discretion, and sovereign decisions of the relevant government authorities, Embassies, Consulates, and Visa Application Centres.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Go Visas acts as an independent visa and application support service</strong> and does not guarantee the approval, validity period, or ultimate outcome of any application.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By instructing Go Visas to provide services, the client acknowledges, confirms, and agrees to the terms of this Cancellation Policy.
              </p>
            </div>
          </div>

          {/* Action / Contact Card */}
          <div className="mt-12 bg-gradient-to-br from-[#002868] to-[#001844] rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Need to submit a cancellation request?</h3>
              <p className="text-white/80 text-sm max-w-xl mb-6">
                Please email our support office directly with your full name, application reference number, and reason for cancellation.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:office@govisas.co.uk?subject=Cancellation%20Request%20-%20Go%20Visas"
                  className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D24] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md text-sm"
                >
                  <Mail className="w-4 h-4" />
                  Email: office@govisas.co.uk
                </a>
                <a
                  href="tel:+447875743834"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm border border-white/20"
                >
                  <Phone className="w-4 h-4" />
                  +44 787 5743 834
                </a>
                <Link
                  href="/terms"
                  className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium ml-auto"
                >
                  View Terms &amp; Conditions <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
