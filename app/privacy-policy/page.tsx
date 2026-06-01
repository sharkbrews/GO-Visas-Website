"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: 1 January 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray prose-headings:text-brand-navy prose-a:text-brand-red">
          <h2>1. Introduction</h2>
          <p>
            GO VISAS (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>govisas.co.uk</strong> or use our visa application services.
          </p>
          <p>
            We are registered with the Information Commissioner&apos;s Office (ICO) and comply with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
          </p>

          <h2>2. Information We Collect</h2>
          <h3>2.1 Personal Information</h3>
          <p>When you use our services, we may collect:</p>
          <ul>
            <li>Full name, date of birth, nationality, and gender</li>
            <li>Passport details and travel document information</li>
            <li>Contact details (email, phone number, postal address)</li>
            <li>Employment and education details</li>
            <li>Financial information (bank statements, proof of funds)</li>
            <li>Travel history and visa history</li>
            <li>Photographs (passport photos)</li>
          </ul>

          <h3>2.2 Technical Data</h3>
          <ul>
            <li>IP address and browser type</li>
            <li>Pages visited and time spent on site</li>
            <li>Referring website or source</li>
            <li>Device information and operating system</li>
          </ul>

          <h3>2.3 Cookies</h3>
          <p>We use cookies and similar tracking technologies. Please refer to our <a href="/cookies">Cookie Policy</a> for more details.</p>

          <h2>3. How We Use Your Information</h2>
          <p>We use your information for the following purposes:</p>
          <ul>
            <li>Processing and managing your visa application</li>
            <li>Communicating with you about your application status</li>
            <li>Processing payments and generating invoices</li>
            <li>Submitting applications to embassies and consulates on your behalf</li>
            <li>Providing customer support</li>
            <li>Sending service updates and marketing communications (with your consent)</li>
            <li>Complying with legal and regulatory obligations</li>
            <li>Improving our services and user experience</li>
          </ul>

          <h2>4. Legal Basis for Processing</h2>
          <p>We process your personal data on the following legal bases:</p>
          <ul>
            <li><strong>Contractual necessity:</strong> To perform the visa services you have requested</li>
            <li><strong>Legitimate interests:</strong> To improve our services and communicate with you</li>
            <li><strong>Consent:</strong> For marketing communications and non-essential cookies</li>
            <li><strong>Legal obligation:</strong> To comply with immigration and financial regulations</li>
          </ul>

          <h2>5. Data Sharing</h2>
          <p>We may share your personal data with:</p>
          <ul>
            <li>Embassies, consulates, and immigration authorities (as required for your application)</li>
            <li>Payment processors (Stripe) for transaction processing</li>
            <li>Cloud service providers who host our platform</li>
            <li>Professional advisors (legal, accounting) when necessary</li>
          </ul>
          <p>We do <strong>not</strong> sell your personal data to third parties.</p>

          <h2>6. Data Retention</h2>
          <p>
            We retain your personal data for as long as necessary to provide our services and comply with legal obligations. Visa application data is retained for a minimum of 6 years after the application is completed or cancelled, in line with OISC/IAA record-keeping requirements.
          </p>

          <h2>7. Your Rights</h2>
          <p>Under the UK GDPR, you have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data (subject to legal retention requirements)</li>
            <li>Object to processing of your data</li>
            <li>Request restriction of processing</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p>To exercise these rights, contact us at <strong>privacy@govisas.co.uk</strong>.</p>

          <h2>8. Data Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal data, including encryption at rest and in transit, access controls, regular security audits, and secure payment processing via Stripe.
          </p>

          <h2>9. International Transfers</h2>
          <p>
            Your data may be transferred to countries outside the UK when submitting visa applications to foreign embassies. Such transfers are necessary for the performance of our contract with you and are subject to appropriate safeguards.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us:
          </p>
          <ul>
            <li>Email: <strong>privacy@govisas.co.uk</strong></li>
            <li>Phone: <strong>+44 20 1234 5678</strong></li>
            <li>Address: 123 Visa Street, London, United Kingdom</li>
          </ul>
          <p>
            You also have the right to lodge a complaint with the ICO: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
