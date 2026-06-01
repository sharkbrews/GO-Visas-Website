"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  FileText,
  Eye,
  Building2,
  Plane,
  Upload,
  Download,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const statusSteps = [
  { key: "DRAFT", label: "Draft", icon: FileText },
  { key: "SUBMITTED", label: "Submitted", icon: CheckCircle },
  { key: "DOCUMENTS_PENDING", label: "Documents Pending", icon: AlertCircle },
  { key: "UNDER_REVIEW", label: "Under Review", icon: Eye },
  { key: "AWAITING_EMBASSY", label: "Awaiting Embassy", icon: Building2 },
  { key: "APPROVED", label: "Approved", icon: CheckCircle },
  { key: "COMPLETED", label: "Completed", icon: Plane },
];

const mockApp = {
  ref: "GOV-250528-00042",
  destination: "United States",
  flag: "🇺🇸",
  visaType: "Tourist Visa",
  status: "UNDER_REVIEW",
  created: "28 May 2025",
  updated: "29 May 2025",
  price: 149,
  applicant: { name: "Sarah Mitchell", email: "sarah@email.com", phone: "+44 7700 000000", passport: "123456789", dob: "15 March 1990" },
  travel: { from: "15 June 2025", to: "30 June 2025", purpose: "Leisure holiday to New York and California" },
  documents: [
    { name: "Passport Scan", status: "verified", date: "28 May 2025" },
    { name: "Passport Photo", status: "verified", date: "28 May 2025" },
    { name: "Bank Statement", status: "pending", date: "28 May 2025" },
    { name: "Travel Itinerary", status: "verified", date: "28 May 2025" },
  ],
  history: [
    { status: "Application Created", date: "28 May 2025, 09:15", note: "Application submitted successfully" },
    { status: "Payment Received", date: "28 May 2025, 09:16", note: "£149.00 paid via Stripe" },
    { status: "Documents Uploaded", date: "28 May 2025, 09:30", note: "4 documents uploaded" },
    { status: "Under Review", date: "29 May 2025, 11:00", note: "Application assigned to agent John D." },
  ],
};

export default function ApplicationDetailPage() {
  const params = useParams();
  const currentIndex = statusSteps.findIndex((s) => s.key === mockApp.status);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/portal/applications" className="text-sm text-muted hover:text-brand-red">← Back to Applications</Link>
          </div>
          <h1 className="text-2xl font-bold text-brand-navy flex items-center gap-3">
            <span className="text-3xl">{mockApp.flag}</span>
            {mockApp.destination} — {mockApp.visaType}
          </h1>
          <p className="font-mono text-sm text-muted mt-1">{mockApp.ref}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 text-sm"><Download className="w-4 h-4" />Download Receipt</Button>
          <a href="https://wa.me/442012345678" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2 text-sm"><MessageCircle className="w-4 h-4" />Chat Support</Button>
          </a>
        </div>
      </div>

      {/* Progress Timeline */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-brand-navy mb-6">Application Progress</h3>
          <div className="flex items-center justify-between overflow-x-auto pb-2">
            {statusSteps.map((step, i) => {
              const StepIcon = step.icon;
              const isComplete = i < currentIndex;
              const isCurrent = i === currentIndex;
              return (
                <div key={step.key} className="flex items-center flex-1 min-w-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isCurrent ? "bg-brand-red border-brand-red text-white shadow-lg shadow-red-500/30"
                        : isComplete ? "bg-green-500 border-green-500 text-white"
                        : "bg-gray-100 border-gray-200 text-gray-400"
                    }`}>
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <p className={`text-[10px] font-medium mt-1.5 text-center leading-tight ${isCurrent ? "text-brand-red" : isComplete ? "text-green-600" : "text-gray-400"}`}>
                      {step.label}
                    </p>
                  </div>
                  {i < statusSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 ${i < currentIndex ? "bg-green-500" : "bg-gray-200"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Details */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader><CardTitle className="text-base text-brand-navy">Application Details</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-brand-navy mb-3">Applicant</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div className="text-muted">Full Name</div><div className="font-medium">{mockApp.applicant.name}</div>
                <div className="text-muted">Email</div><div className="font-medium">{mockApp.applicant.email}</div>
                <div className="text-muted">Phone</div><div className="font-medium">{mockApp.applicant.phone}</div>
                <div className="text-muted">Passport No.</div><div className="font-medium">{mockApp.applicant.passport}</div>
                <div className="text-muted">Date of Birth</div><div className="font-medium">{mockApp.applicant.dob}</div>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4">
              <h4 className="text-sm font-semibold text-brand-navy mb-3">Travel Details</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div className="text-muted">Travel From</div><div className="font-medium">{mockApp.travel.from}</div>
                <div className="text-muted">Travel To</div><div className="font-medium">{mockApp.travel.to}</div>
                <div className="text-muted">Purpose</div><div className="font-medium">{mockApp.travel.purpose}</div>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4">
              <h4 className="text-sm font-semibold text-brand-navy mb-3">Documents</h4>
              <div className="space-y-2">
                {mockApp.documents.map((doc) => (
                  <div key={doc.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-[var(--radius-md)]">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium">{doc.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.status === "verified" ? "success" : "warning"} className="text-xs capitalize">
                        {doc.status}
                      </Badge>
                      <span className="text-xs text-muted">{doc.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Side Panel */}
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted mb-1">Amount Paid</p>
              <p className="text-3xl font-bold text-brand-red">£{mockApp.price}.00</p>
              <p className="text-xs text-muted mt-1">Invoice #INV-2025-042</p>
              <Button variant="outline" size="sm" className="mt-4 w-full gap-1 text-xs">
                <Download className="w-3.5 h-3.5" /> Download Invoice
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-brand-navy">Status History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockApp.history.map((h, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-brand-red mt-1.5" />
                      {i < mockApp.history.length - 1 && <div className="w-px flex-1 bg-gray-200" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium text-brand-navy">{h.status}</p>
                      <p className="text-xs text-muted">{h.date}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{h.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
