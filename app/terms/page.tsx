"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Terms &amp; Conditions</h1>
          <p className="text-white/60 text-sm">Last updated: 1 January 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray prose-headings:text-brand-navy prose-a:text-brand-red">
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using the services provided by GO VISAS (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use our services.
          </p>

          <h2>2. Services</h2>
          <p>GO VISAS provides visa application assistance services, including but not limited to:</p>
          <ul>
            <li>Guidance on visa types and requirements</li>
            <li>Application form preparation and review</li>
            <li>Document verification and submission support</li>
            <li>Liaison with embassies and consulates</li>
            <li>Application tracking and status updates</li>
          </ul>
          <p>
            <strong>Important:</strong> GO VISAS acts as an immigration advisor and does not guarantee the approval of any visa application. The final decision rests solely with the relevant embassy or immigration authority.
          </p>

          <h2>3. Eligibility</h2>
          <p>
            You must be at least 18 years old to use our services. If you are applying on behalf of a minor or another person, you must have the legal authority to do so and accept these terms on their behalf.
          </p>

          <h2>4. User Obligations</h2>
          <p>When using our services, you agree to:</p>
          <ul>
            <li>Provide accurate, truthful, and complete information</li>
            <li>Supply all required documents in a timely manner</li>
            <li>Not submit fraudulent or forged documents</li>
            <li>Keep your account credentials secure</li>
            <li>Respond promptly to requests for additional information</li>
            <li>Comply with all applicable laws and regulations</li>
          </ul>

          <h2>5. Fees and Payment</h2>
          <ul>
            <li>All fees are displayed in British Pounds Sterling (GBP) and are inclusive of VAT where applicable</li>
            <li>Payment must be made in full before we begin processing your application</li>
            <li>Payments are processed securely via Stripe</li>
            <li>Embassy/consulate fees (if any) are separate from our service fees</li>
            <li>Discount codes, where applicable, cannot be combined and are subject to validity periods</li>
          </ul>

          <h2>6. Refund Policy</h2>
          <ul>
            <li><strong>Before processing begins:</strong> Full refund available within 48 hours of payment</li>
            <li><strong>After processing begins:</strong> A partial refund may be available, minus any costs already incurred</li>
            <li><strong>After submission to embassy:</strong> No refund, as embassy fees are non-refundable and work has been completed</li>
            <li><strong>Visa denial:</strong> Our service fee is non-refundable if your visa application is denied, as we have completed the agreed-upon services</li>
          </ul>

          <h2>7. Intellectual Property</h2>
          <p>
            All content on this website — including text, graphics, logos, images, and software — is the property of GO VISAS and is protected by copyright and intellectual property laws. You may not reproduce, distribute, or modify any content without our prior written consent.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law:</p>
          <ul>
            <li>GO VISAS shall not be liable for visa denials, delays, or decisions made by embassies or immigration authorities</li>
            <li>We are not responsible for travel disruptions, missed flights, or consequential losses arising from visa processing delays</li>
            <li>Our total liability shall not exceed the amount paid for the specific service in question</li>
          </ul>

          <h2>9. Data Protection</h2>
          <p>
            We process your personal data in accordance with our <a href="/privacy-policy">Privacy Policy</a> and applicable data protection laws including UK GDPR.
          </p>

          <h2>10. Regulatory Status</h2>
          <p>
            GO VISAS is regulated by the Immigration Advisers Authority (IAA) in the United Kingdom. We adhere to the Code of Standards set by the IAA and the Office of the Immigration Services Commissioner (OISC).
          </p>

          <h2>11. Dispute Resolution</h2>
          <p>
            In the event of a dispute, we encourage you to contact us first to seek a resolution. If a satisfactory resolution cannot be reached, disputes shall be resolved under the jurisdiction of the courts of England and Wales.
          </p>

          <h2>12. Changes to Terms</h2>
          <p>
            We reserve the right to update these Terms &amp; Conditions at any time. Changes take effect upon posting to our website. Continued use of our services after changes constitutes acceptance of the revised terms.
          </p>

          <h2>13. Contact Us</h2>
          <p>For questions about these Terms &amp; Conditions:</p>
          <ul>
            <li>Email: <strong>legal@govisas.co.uk</strong></li>
            <li>Phone: <strong>+44 20 1234 5678</strong></li>
            <li>Address: 123 Visa Street, London, United Kingdom</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}
