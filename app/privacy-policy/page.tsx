"use client";

import Link from "next/link";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileText,
  Cookie,
  UserCheck,
  Scale,
  Building,
  Mail,
  Phone,
  Globe,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Database,
  Share2,
  Smartphone,
  Info,
} from "lucide-react";

const sections = [
  { id: "section-1", title: "1. The Personal Information We Collect" },
  { id: "section-2", title: "2. How We Use Your Personal Information" },
  { id: "section-3", title: "3. How We Share and Transfer Information" },
  { id: "section-4", title: "4. Cookies & Tracking Technologies" },
  { id: "section-5", title: "5. Your Choices & Controls" },
  { id: "section-6", title: "6. Other State Privacy Rights" },
  { id: "section-7", title: "7. Data Security" },
  { id: "section-8", title: "8. Data Retention" },
  { id: "section-9", title: "9. Opting Out of Communications" },
  { id: "section-10", title: "10. Links to Other Websites" },
  { id: "section-11", title: "11. Children's Information" },
  { id: "section-12", title: "12. Notice for UK & EEA Individuals (GDPR)" },
  { id: "section-13", title: "13. How to Contact Us & Updates" },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-[#002868] via-[#001f52] to-[#001030] pt-32 pb-20 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium mb-6">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>UK GDPR &amp; Data Protection Compliant</span>
            <span className="text-white/40">•</span>
            <span className="text-white/80">Updated: 24 October 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 max-w-4xl">
            GO Visas Privacy Policy
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl leading-relaxed">
            We are committed to delivering top-notch service to our customers, and we deeply value the trust you place in us. 
            This Privacy Policy explains how we collect, handle, protect, and process your personal data.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/70">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <Building className="w-4 h-4 text-white/60" /> Data Controller: GO Visas UK Limited
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <Lock className="w-4 h-4 text-white/60" /> ISO/IEC 27001 Security Best Practices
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
                    {sections.map((sec) => (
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

                {/* Quick Contact Card */}
                <div className="bg-gradient-to-br from-[#002868] to-[#001A45] rounded-2xl p-6 text-white shadow-md">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-base mb-1">Privacy Officer Contact</h4>
                  <p className="text-white/70 text-xs mb-4 leading-relaxed">
                    Have questions or need to exercise your data subject rights under UK GDPR? Reach out directly.
                  </p>
                  <div className="space-y-2 text-xs text-white/80">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#C8102E]" />
                      <a href="mailto:office@govisas.co.uk" className="hover:underline">
                        office@govisas.co.uk
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#C8102E]" />
                      <a href="tel:+447875743834" className="hover:underline">
                        +44 787 5743 834
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column: Full Detailed Content */}
            <div className="lg:col-span-8 space-y-8">
              {/* Introduction Box */}
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <h2 className="text-2xl font-bold text-[#002868] mb-4">Welcome to GO Visas Privacy Policy</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  We are committed to delivering top-notch service to our customers, and we deeply value the trust you place in us. It’s important to us that you understand how we collect, use, and protect your personal information. This Privacy Policy is here to explain our practices and ensure transparency about how we handle your data.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  By using our websites, applications, and visa consultation services, you acknowledge the terms of this Privacy Policy.
                </p>
              </div>

              {/* Section 1 */}
              <div id="section-1" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">The Personal Information We Collect</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">
                  At GO Visas, we offer a range of services including travel bookings, travel protection, passport and visa assistance, and more. To provide these services effectively, we need to collect certain personal information.
                </p>

                {/* Sub-cards */}
                <div className="space-y-4">
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-[#002868] text-base mb-2">Personal Information You Provide Directly</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li>
                        <strong className="text-slate-900">Basic Info:</strong> When you use our websites, apps, or services, we may ask you to provide personal details such as your name, residential address, telephone number, and email address.
                      </li>
                      <li>
                        <strong className="text-slate-900">Identification:</strong> We may need government IDs like passports, driver&apos;s licenses, national identity cards, and other personal documents.
                      </li>
                      <li>
                        <strong className="text-slate-900">Background Information:</strong> This can include date of birth, marital status, employment history, educational background, and specific job details.
                      </li>
                      <li>
                        <strong className="text-slate-900">Financial Info:</strong> We collect payment and transaction details to process authorized fees.
                      </li>
                      <li>
                        <strong className="text-slate-900">Documents:</strong> For certain services, we might need documents like passport scans, educational certificates, bank statements, or official visa documents.
                      </li>
                    </ul>
                    <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-200/60">
                      We may collect this information directly from you or, with your consent, from other sources such as travel agents, family, friends, government agencies, and trip providers like hotels and airlines.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-[#002868] text-base mb-2">Personal Information We Collect Automatically</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li>
                        <strong className="text-slate-900">Unique IDs:</strong> We use cookies or advertising IDs to remember your preferences and make it easier to navigate our services.
                      </li>
                      <li>
                        <strong className="text-slate-900">Technical Details:</strong> Your IP address, device information, browser type, and operating system are collected automatically.
                      </li>
                      <li>
                        <strong className="text-slate-900">Usage Data:</strong> Information about your interactions with our apps and websites is gathered to understand how you use our services.
                      </li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-amber-50/50 border border-amber-200/60">
                    <h4 className="font-bold text-amber-900 text-base mb-2">Sensitive Personal Information</h4>
                    <p className="text-sm text-slate-700 leading-relaxed mb-3">
                      For specific services, such as visa or immigration assistance, we might need to request additional sensitive information required by foreign sovereign governments:
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>
                        <strong className="text-slate-900">Detailed Background:</strong> Personal and family information, travel history, and financial records.
                      </li>
                      <li>
                        <strong className="text-slate-900">Sensitive Details:</strong> Ethnicity, race, religion, health information, or criminal history, if strictly required by relevant consular authorities.
                      </li>
                    </ul>
                    <p className="text-xs text-amber-800/80 mt-3">
                      We collect this information strictly to provide you with the best possible service and ensure that we meet all necessary statutory requirements for your travel needs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div id="section-2" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">How We Use Your Personal Information</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">
                  We use your personal information in various ways to provide and improve our services:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Creating Your Account</strong>
                    We collect basic details like name and contact information to create, authenticate, and manage your account.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Providing Our Services</strong>
                    To process travel bookings, prepare visa dossiers, and verify consular requirements tailored to issuing countries.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Booking Services</strong>
                    Processing vacation or holiday requests and transferring relevant information to partner airlines, hotels, and logistics.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Uploading Photos</strong>
                    Reviewing and sizing digital passport photos to meet stringent biometric standards of consulates.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Marketing &amp; Updates</strong>
                    Keeping you informed of updates, deals, or visa fee changes (where you have consented or requested updates).
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Customer Communications</strong>
                    Answering inquiries, providing status updates, and sending reminders for expiring travel visas.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Administrative &amp; R&amp;D</strong>
                    Managing system stability, auditing operations, and analyzing usage patterns to continuously improve services.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868] block mb-1">Security &amp; Legal Compliance</strong>
                    Detecting fraud, complying with law enforcement subpoenas, and protecting users against unauthorized access.
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-600">
                  <strong className="text-slate-900">Follow-Up Services:</strong> For ongoing needs like visa extensions or changes in employment status, we may use your previously collected information to provide necessary follow-up services with your explicit consent.
                </div>
              </div>

              {/* Section 3 */}
              <div id="section-3" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">How We Share and Transfer Your Personal Information</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  We may share your personal information in specific, authorized ways to deliver our services:
                </p>

                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50">
                    <Share2 className="w-4 h-4 text-[#002868] mt-1 shrink-0" />
                    <div>
                      <strong className="text-slate-900">Affiliates &amp; Subsidiaries:</strong> Within our group of companies to deliver travel bookings, visa applications, or immigration requests, including translators and logistics partners.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50">
                    <Database className="w-4 h-4 text-[#002868] mt-1 shrink-0" />
                    <div>
                      <strong className="text-slate-900">Vendors and Service Providers:</strong> Trusted third parties who support our IT infrastructure, chatbots, cloud analytics, and photo verification tools.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50">
                    <Building className="w-4 h-4 text-[#002868] mt-1 shrink-0" />
                    <div>
                      <strong className="text-slate-900">Government Entities &amp; VACs:</strong> Visa application centres (e.g. VFS, TLS, BLS), foreign embassies, consulates, and passport offices required to adjudicate your application.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50">
                    <Globe className="w-4 h-4 text-[#002868] mt-1 shrink-0" />
                    <div>
                      <strong className="text-slate-900">Trip Providers &amp; Companions:</strong> Airlines, hotels, and tour operators involved in your itinerary, or accompanying group members if organizing shared travel.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50">
                    <Scale className="w-4 h-4 text-[#002868] mt-1 shrink-0" />
                    <div>
                      <strong className="text-slate-900">Legal Requirements &amp; Business Transfers:</strong> Disclosing information when required by lawful court orders, subpoenas, or during corporate transactions like mergers or acquisitions.
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div id="section-4" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    4
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Cookies and Tracking Technologies</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  To enhance your experience on our websites and apps, we use cookies, pixel tags, and tracking tools:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 mb-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2 font-bold text-[#002868] mb-1">
                      <Cookie className="w-4 h-4" /> Cookies
                    </div>
                    Small data files stored on your browser to remember preferences, keep you logged in, and facilitate fast navigation.
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2 font-bold text-[#002868] mb-1">
                      <Eye className="w-4 h-4" /> Pixel Tags
                    </div>
                    Web beacons embedded in pages and emails to assess message delivery, user interaction, and communication effectiveness.
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  We also use third-party analytics (such as Google Analytics) and cross-device tracking to understand user interactions and deliver relevant content. You can manage or disable cookie tracking via your browser settings anytime.
                </p>
              </div>

              {/* Section 5 */}
              <div id="section-5" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    5
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Your Choices</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  You have full control over the personal information we collect and how we use it:
                </p>

                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <strong>Opt-Out of Promotional Emails:</strong> Click the &quot;unsubscribe&quot; link at the bottom of any promotional email, or contact us at <a href="mailto:office@govisas.co.uk" className="text-[#002868] underline font-medium">office@govisas.co.uk</a>.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <strong>Interest-Based Ads:</strong> Adjust preferences via Google Ad Settings, NAI (Network Advertising Initiative), or DAA (Digital Advertising Alliance) opt-out portals.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <strong>Mobile Tracking Controls:</strong> iOS users can disable &quot;Allow Apps to Request to Track&quot; in Settings &gt; Privacy. Android users can toggle &quot;Opt out of Ads Personalization&quot;.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div id="section-6" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    6
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">Other State Privacy Rights</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  If you reside in certain jurisdictions (including specific U.S. states), you may hold statutory rights including the Right to Access, Right to Correct, Right to Delete, Right to Opt-Out of targeted data sales, and the Right to Appeal.
                </p>
                <p className="text-sm text-slate-600">
                  To exercise any of these rights, contact us at <a href="mailto:office@govisas.co.uk" className="text-[#002868] font-semibold underline">office@govisas.co.uk</a> or call <a href="tel:+447875743834" className="text-[#002868] font-semibold underline">+44 787 5743 834</a>.
                </p>
              </div>

              {/* Section 7 & 8 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div id="section-7" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                  <div className="flex items-center gap-3 mb-3">
                    <Lock className="w-5 h-5 text-[#002868]" />
                    <h3 className="text-xl font-bold text-[#002868]">7. Security</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    We employ robust technical and organizational safeguards to protect your personal information against loss, theft, and unauthorized alteration.
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Please use a strong, unique password for your account. If you ever suspect your credentials have been compromised, contact us immediately.
                  </p>
                </div>

                <div id="section-8" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                  <div className="flex items-center gap-3 mb-3">
                    <Database className="w-5 h-5 text-[#002868]" />
                    <h3 className="text-xl font-bold text-[#002868]">8. Data Retention</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    We retain personal data only for as long as strictly necessary to fulfill the purposes of processing, comply with statutory tax/legal duties, and resolve disputes.
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    When data reaches the end of its retention schedule, it is securely destroyed or anonymized.
                  </p>
                </div>
              </div>

              {/* Section 9, 10, 11 */}
              <div className="space-y-6">
                <div id="section-9" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm scroll-mt-28">
                  <h3 className="font-bold text-[#002868] text-lg mb-2">9. How to Opt-Out of Further Communication</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    If you would rather not receive marketing communications or newsletter bulletins from us, click the &quot;unsubscribe&quot; link in our emails or write to <a href="mailto:office@govisas.co.uk" className="text-[#002868] underline font-semibold">office@govisas.co.uk</a>.
                  </p>
                </div>

                <div id="section-10" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm scroll-mt-28">
                  <h3 className="font-bold text-[#002868] text-lg mb-2">10. Links to Other Websites &amp; Social Widgets</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-2">
                    Our platform may contain links to external websites, consulates, or third-party service portals. We are not responsible for the privacy practices or content of third-party domains.
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Social media widgets (such as Facebook or LinkedIn buttons) may track interaction data in accordance with their respective privacy policies.
                  </p>
                </div>

                <div id="section-11" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm scroll-mt-28">
                  <h3 className="font-bold text-[#002868] text-lg mb-2">11. Personal Information from Children</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We do not knowingly collect personal information directly from children under 16 without parental or guardian consent. Applications for minors must always be handled by an authorized parent or legal guardian. If you believe we inadvertently hold unauthorized minor data, please contact us for immediate deletion.
                  </p>
                </div>
              </div>

              {/* Section 12: UK & EEA GDPR Notice */}
              <div id="section-12" className="bg-white rounded-2xl p-8 border-2 border-[#002868]/20 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868] text-white font-bold text-sm flex items-center justify-center">
                    12
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">
                    Additional Information for Individuals in the EEA / UK (GDPR)
                  </h3>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 mb-6">
                  <h4 className="font-bold text-[#002868] text-sm uppercase tracking-wider mb-2">Lawful Basis for Processing</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We collect and process your personal data primarily under <strong>Contractual Necessity</strong> (to handle your visa, passport, document legalization, or immigration requests) and <strong>Legitimate Interests</strong> in accordance with UK GDPR, EU GDPR, and the Swiss Federal Act on Data Protection (FADP).
                  </p>
                </div>

                <h4 className="font-bold text-slate-900 text-base mb-3">Your Statutory Data Subject Rights:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600 mb-6">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right of Access / Know:</strong> Request a copy of the personal data we hold about you.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right to Rectification:</strong> Request correction of inaccurate or incomplete records.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right to Erasure (Delete):</strong> Request deletion of your data where legally permissible.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right to Restrict:</strong> Limit how we process your information in certain circumstances.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right to Portability:</strong> Receive your data in a structured, machine-readable format.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-[#002868]">Right to Object:</strong> Object to processing based on legitimate interests or direct marketing.
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-600 mb-6">
                  <p>
                    <strong className="text-slate-900">International Transfers:</strong> Personal data may be processed in countries outside the UK/EEA (e.g. issuing consulates or overseas visa departments). Where transfers occur, we implement adequacy decisions or standard contractual clauses (SCCs) to guarantee data safeguards.
                  </p>
                  <p>
                    <strong className="text-slate-900">Regulatory Complaints:</strong> In the UK, you have the right to lodge a complaint with the <strong>Information Commissioner&apos;s Office (ICO)</strong> at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#002868] underline font-medium">ico.org.uk</a>. For EU residents, visit ec.europa.eu, and for Switzerland, consult edoeb.admin.ch.
                  </p>
                </div>
              </div>

              {/* Section 13 */}
              <div id="section-13" className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm scroll-mt-28">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#002868]/10 text-[#002868] font-bold text-sm flex items-center justify-center">
                    13
                  </span>
                  <h3 className="text-2xl font-bold text-[#002868]">How to Contact Us &amp; Updates</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">
                  If you have questions, concerns, or requests regarding this Privacy Policy or our data handling practices, please contact our appointed Privacy Officer:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-6">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Email Inquiries</div>
                    <a href="mailto:office@govisas.co.uk" className="font-bold text-[#002868] text-base hover:text-[#C8102E]">
                      office@govisas.co.uk
                    </a>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Telephone</div>
                    <a href="tel:+447875743834" className="font-bold text-[#002868] text-base hover:text-[#C8102E]">
                      +44 787 5743 834
                    </a>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Official Website</div>
                    <div className="font-bold text-slate-800 text-base">www.govisas.co.uk</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Registered Location</div>
                    <div className="font-bold text-slate-800 text-base">London, United Kingdom</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-500 leading-relaxed">
                  <strong className="text-slate-900">Updates to This Policy:</strong> We may revise this Privacy Policy periodically to reflect changes in our legal requirements or service enhancements. The effective date of the latest revision will always appear at the top of this document.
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
