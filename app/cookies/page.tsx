"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Cookie Policy</h1>
          <p className="text-white/60 text-sm">Last updated: 1 January 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray prose-headings:text-brand-navy prose-a:text-brand-red">
          <h2>1. What Are Cookies</h2>
          <p>
            Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience by remembering your preferences and understanding how you use our site.
          </p>

          <h2>2. Types of Cookies We Use</h2>

          <h3>2.1 Essential Cookies</h3>
          <p>These cookies are necessary for the website to function properly. They cannot be disabled.</p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>session_id</code></td>
                <td>Maintains your logged-in session</td>
                <td>Session</td>
              </tr>
              <tr>
                <td><code>csrf_token</code></td>
                <td>Security token to prevent CSRF attacks</td>
                <td>Session</td>
              </tr>
              <tr>
                <td><code>cookie_consent</code></td>
                <td>Stores your cookie preferences</td>
                <td>1 year</td>
              </tr>
            </tbody>
          </table>

          <h3>2.2 Functional Cookies</h3>
          <p>These cookies remember your preferences and settings to enhance your experience.</p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>preferred_lang</code></td>
                <td>Remembers your language preference</td>
                <td>1 year</td>
              </tr>
              <tr>
                <td><code>recent_countries</code></td>
                <td>Remembers recently viewed destinations</td>
                <td>30 days</td>
              </tr>
            </tbody>
          </table>

          <h3>2.3 Analytics Cookies</h3>
          <p>These cookies help us understand how visitors interact with our website.</p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>_ga</code></td>
                <td>Google Analytics — distinguishes unique users</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td><code>_ga_*</code></td>
                <td>Google Analytics — maintains session state</td>
                <td>2 years</td>
              </tr>
            </tbody>
          </table>

          <h3>2.4 Marketing Cookies</h3>
          <p>These cookies are used to deliver relevant advertisements and measure campaign effectiveness. We only set these with your consent.</p>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>_fbp</code></td>
                <td>Facebook Pixel — ad tracking</td>
                <td>3 months</td>
              </tr>
              <tr>
                <td><code>_gcl_au</code></td>
                <td>Google Ads — conversion tracking</td>
                <td>3 months</td>
              </tr>
            </tbody>
          </table>

          <h2>3. Managing Cookies</h2>
          <p>
            You can manage your cookie preferences at any time by clicking the &quot;Cookie Settings&quot; link in our website footer. You can also control cookies through your browser settings:
          </p>
          <ul>
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
            <li><a href="https://support.microsoft.com/windows/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
          </ul>
          <p>
            <strong>Note:</strong> Disabling essential cookies may affect the functionality of our website and your ability to use our visa application services.
          </p>

          <h2>4. Third-Party Cookies</h2>
          <p>
            Some cookies on our site are set by third-party services we use, including Google Analytics, Facebook, Stripe (payment processing), and Intercom (chat support). These services have their own privacy and cookie policies.
          </p>

          <h2>5. Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated &quot;last updated&quot; date.
          </p>

          <h2>6. Contact Us</h2>
          <p>If you have questions about our use of cookies:</p>
          <ul>
            <li>Email: <strong>privacy@govisas.co.uk</strong></li>
            <li>Phone: <strong>+44 20 1234 5678</strong></li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}
