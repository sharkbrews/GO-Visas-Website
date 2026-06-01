"use client";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Award,
  Users,
  Globe,
  Clock,
  Heart,
  Target,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

const team = [
  { name: "Richard Davies", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" },
  { name: "Amira Patel", role: "Head of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" },
  { name: "James Chen", role: "Senior Immigration Consultant", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" },
  { name: "Sarah Thompson", role: "Customer Success Manager", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/10 border-white/10 text-white">
            <Shield className="w-3 h-3 mr-1" />
            IAA Regulated
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">About GO VISAS</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            A trusted UK-based visa agency helping thousands of travellers achieve their dreams since 2013.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-red-50 text-brand-red border-red-100">
                <Heart className="w-3 h-3 mr-1" /> Our Story
              </Badge>
              <h2 className="text-3xl font-bold text-brand-navy mb-6">Making Visa Applications Simple Since 2013</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  GO VISAS was founded with a simple mission: to take the stress and confusion out of visa applications. Based in London, we&apos;ve grown from a small consultancy to one of the UK&apos;s most trusted visa agencies.
                </p>
                <p>
                  Our team of experienced immigration consultants understands the complexities of visa processes across 50+ countries. We combine expert knowledge with modern technology to provide a seamless application experience.
                </p>
                <p>
                  We&apos;re proud to be regulated by the Immigration Advisers Authority (IAA) and maintain the highest standards of professionalism and ethical conduct in everything we do.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, value: "50+", label: "Countries Covered" },
                { icon: Users, value: "10,000+", label: "Happy Customers" },
                { icon: Award, value: "98%", label: "Approval Rate" },
                { icon: Clock, value: "12+", label: "Years Experience" },
              ].map(({ icon: Icon, value, label }) => (
                <Card key={label} className="border-0 shadow-sm text-center p-6">
                  <Icon className="w-8 h-8 text-brand-red mx-auto mb-3" />
                  <p className="text-2xl font-bold text-brand-navy">{value}</p>
                  <p className="text-sm text-muted">{label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">Our Values</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Trust & Integrity", desc: "We handle your personal data with the utmost care and transparency." },
              { icon: Target, title: "Excellence", desc: "We strive for the highest approval rates and fastest processing times." },
              { icon: Heart, title: "Customer First", desc: "Your journey is our priority. We go above and beyond to help you succeed." },
              { icon: Briefcase, title: "Expertise", desc: "Our consultants have deep knowledge of immigration law and procedures." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="border-0 shadow-sm text-center p-6 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-brand-navy" />
                </div>
                <h3 className="font-semibold text-brand-navy mb-2">{title}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">Meet Our Team</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Experienced immigration professionals dedicated to your success.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-gray-100 group-hover:ring-brand-red/20 transition-all">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-brand-navy">{member.name}</h3>
                <p className="text-sm text-muted">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-red to-brand-red-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-white/80 mb-8">Contact us today and let our experts handle your visa application.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/portal/apply">
              <Button size="lg" className="bg-white text-brand-red hover:bg-gray-100 gap-2">
                Apply Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
