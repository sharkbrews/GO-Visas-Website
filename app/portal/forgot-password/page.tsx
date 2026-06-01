"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, ArrowLeft, CheckCircle, Plane } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: "Sending reset instructions...",
        success: () => {
          setIsSubmitting(false);
          setSubmitted(true);
          return "Password recovery email sent!";
        },
        error: "Failed to send email. Please try again.",
      }
    );
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-canvas">
        <div className="w-full max-w-md">
          <Link href="/" className="block mb-10">
            <img src="/logo.svg" alt="GO VISAS" className="h-12" />
          </Link>

          {!submitted ? (
            <>
              <h1 className="text-2xl font-bold text-brand-navy mb-2">Reset Password</h1>
              <p className="text-muted mb-8">
                Enter your email address and we'll send you instructions to reset your password.
              </p>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      className="pl-10 h-12"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 text-base" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Reset Link"}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-500">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-brand-navy">Check Your Email</h1>
              <p className="text-muted leading-relaxed">
                We've sent a password reset link to <strong className="text-brand-navy">{email}</strong>.
                Please check your inbox and click the link to reset your password.
              </p>
              <Button
                variant="outline"
                className="w-full h-12"
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                }}
              >
                Resend Email
              </Button>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <Link
              href="/portal/login"
              className="inline-flex items-center gap-2 text-sm text-brand-red font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Right — Visual */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] items-center justify-center p-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="absolute top-20 right-10 w-72 h-72 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 text-center max-w-md">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <Plane className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Fast & Secure Passwords</h2>
          <p className="text-white/60 leading-relaxed">
            Your security is our priority. Reset links are encrypted and expire in 1 hour.
          </p>
        </div>
      </div>
    </div>
  );
}
