"use client";

import { useState } from "react";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  CheckCircle,
  Clock,
  FileText,
  Eye,
  Building2,
  XCircle,
  Plane,
  AlertCircle,
} from "lucide-react";

const statusSteps = [
  { key: "DRAFT", label: "Draft", icon: FileText },
  { key: "SUBMITTED", label: "Submitted", icon: CheckCircle },
  { key: "DOCUMENTS_PENDING", label: "Documents Pending", icon: AlertCircle },
  { key: "UNDER_REVIEW", label: "Under Review", icon: Eye },
  { key: "AWAITING_EMBASSY", label: "Awaiting Embassy", icon: Building2 },
  { key: "APPROVED", label: "Approved", icon: CheckCircle },
  { key: "COMPLETED", label: "Completed", icon: Plane },
];

// Mock result
const mockResult = {
  ref: "GOV-250528-00042",
  customer: "Sarah Mitchell",
  destination: "United States",
  visaType: "Tourist Visa",
  status: "UNDER_REVIEW",
  submittedAt: "28 May 2025",
  history: [
    { status: "DRAFT", date: "27 May 2025", note: "Application created" },
    { status: "SUBMITTED", date: "28 May 2025", note: "Application submitted with all required documents" },
    { status: "DOCUMENTS_PENDING", date: "28 May 2025", note: "Additional bank statement requested" },
    { status: "UNDER_REVIEW", date: "29 May 2025", note: "Application is now under review by our team" },
  ],
};

export default function TrackPage() {
  const [refNumber, setRefNumber] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<typeof mockResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      if (refNumber.toUpperCase().startsWith("GOV-")) {
        setResult(mockResult);
      } else {
        setError("Application not found. Please check your reference number and email.");
        setResult(null);
      }
    }, 1500);
  };

  const currentStatusIndex = result
    ? statusSteps.findIndex((s) => s.key === result.status)
    : -1;

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Track Your Application</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Enter your reference number and email to check the status of your visa application. No login required.
          </p>
        </div>
      </section>

      {/* Tracker */}
      <section className="py-16 bg-canvas">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleTrack} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Reference Number</label>
                  <Input
                    placeholder="e.g., GOV-250528-00042"
                    value={refNumber}
                    onChange={(e) => setRefNumber(e.target.value)}
                    required
                    className="h-12 text-base font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Registered Email</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>
                <Button className="w-full h-12 gap-2 text-base" disabled={loading}>
                  {loading ? (
                    <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <Search className="w-5 h-5" />
                  )}
                  {loading ? "Searching..." : "Track Application"}
                </Button>
              </form>

              {error && (
                <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-[var(--radius-lg)] text-sm flex items-center gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0" />
                  {error}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Result */}
          {result && (
            <div className="mt-8 space-y-6 animate-fade-in-up">
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <p className="font-mono text-sm text-muted">{result.ref}</p>
                      <h2 className="text-xl font-bold text-brand-navy">{result.destination} — {result.visaType}</h2>
                      <p className="text-sm text-muted">Submitted: {result.submittedAt}</p>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700 px-4 py-1.5 text-sm font-semibold">
                      Under Review
                    </Badge>
                  </div>

                  {/* Progress Timeline */}
                  <div className="space-y-0">
                    {statusSteps.map((step, i) => {
                      const StepIcon = step.icon;
                      const isCompleted = i <= currentStatusIndex;
                      const isCurrent = i === currentStatusIndex;

                      return (
                        <div key={step.key} className="flex items-start gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                                isCurrent
                                  ? "bg-brand-red border-brand-red text-white shadow-lg shadow-red-500/30"
                                  : isCompleted
                                  ? "bg-green-500 border-green-500 text-white"
                                  : "bg-gray-100 border-gray-200 text-gray-400"
                              }`}
                            >
                              <StepIcon className="w-5 h-5" />
                            </div>
                            {i < statusSteps.length - 1 && (
                              <div
                                className={`w-0.5 h-12 ${
                                  i < currentStatusIndex ? "bg-green-500" : "bg-gray-200"
                                }`}
                              />
                            )}
                          </div>
                          <div className="pt-2 pb-6">
                            <p className={`font-medium text-sm ${isCurrent ? "text-brand-red" : isCompleted ? "text-brand-navy" : "text-gray-400"}`}>
                              {step.label}
                            </p>
                            {isCompleted && (
                              <p className="text-xs text-muted mt-0.5">
                                {result.history.find((h) => h.status === step.key)?.date || ""}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Status History */}
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-brand-navy mb-4">Status History</h3>
                  <div className="space-y-3">
                    {result.history.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-brand-red mt-1.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-brand-navy">{h.status.replace(/_/g, " ")}</p>
                          <p className="text-muted text-xs">{h.date} — {h.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
