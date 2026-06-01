"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Have questions about your visa application? Our expert team is here to help.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {[
                { icon: Phone, title: "Phone", detail: "+44 20 1234 5678", sub: "Mon–Fri 9am–6pm GMT", color: "bg-blue-50 text-blue-600" },
                { icon: MessageCircle, title: "WhatsApp", detail: "Chat with us", sub: "Quick responses", color: "bg-green-50 text-green-600", href: "https://wa.me/442012345678?text=Hello, I need help with my visa application" },
                { icon: Mail, title: "Email", detail: "support@govisas.co.uk", sub: "We reply within 24 hours", color: "bg-red-50 text-red-600" },
                { icon: MapPin, title: "Office", detail: "123 Visa Street", sub: "London, United Kingdom", color: "bg-purple-50 text-purple-600" },
              ].map(({ icon: Icon, title, detail, sub, color, href }) => (
                <Card key={title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-navy">{title}</h3>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-red hover:underline">{detail}</a>
                      ) : (
                        <p className="text-sm text-gray-700">{detail}</p>
                      )}
                      <p className="text-xs text-muted mt-0.5">{sub}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="border-0 shadow-md lg:col-span-2">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-brand-navy mb-6">Send us a Message</h2>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                      <Input placeholder="John Smith" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                      <Input type="email" placeholder="john@example.com" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                      <Input type="tel" placeholder="+44 ..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                      <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white">
                        <option value="">Select a subject...</option>
                        <option>Visa Application Query</option>
                        <option>Document Requirements</option>
                        <option>Payment Issue</option>
                        <option>General Enquiry</option>
                        <option>Partnership</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                    <textarea
                      className="w-full h-32 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red"
                      placeholder="Tell us how we can help..."
                      required
                    />
                  </div>
                  <Button className="gap-2 w-full sm:w-auto">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
