"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Eye, ArrowRight, Plane, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const statusColors: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  SUBMITTED: "bg-blue-100 text-blue-700",
  DOCUMENTS_PENDING: "bg-amber-100 text-amber-700",
  UNDER_REVIEW: "bg-purple-100 text-purple-700",
  AWAITING_EMBASSY: "bg-indigo-100 text-indigo-700",
  APPROVED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
};

const statusLabels: Record<string, string> = {
  DRAFT: "Draft", SUBMITTED: "Submitted", DOCUMENTS_PENDING: "Docs Pending",
  UNDER_REVIEW: "Under Review", AWAITING_EMBASSY: "At Embassy",
  APPROVED: "Approved", REJECTED: "Rejected", COMPLETED: "Completed",
};

const apps = [
  { ref: "GOV-250528-00042", destination: "🇺🇸 United States", type: "Tourist Visa", status: "UNDER_REVIEW", created: "28 May 2025", updated: "29 May 2025", price: "£149" },
  { ref: "GOV-250520-00035", destination: "🇨🇦 Canada", type: "Student Visa", status: "DOCUMENTS_PENDING", created: "20 May 2025", updated: "22 May 2025", price: "£159" },
  { ref: "GOV-250410-00028", destination: "🇦🇪 UAE", type: "Tourist Visa", status: "COMPLETED", created: "10 Apr 2025", updated: "15 Apr 2025", price: "£89" },
  { ref: "GOV-250301-00015", destination: "🇯🇵 Japan", type: "Tourist Visa", status: "APPROVED", created: "1 Mar 2025", updated: "12 Mar 2025", price: "£139" },
];

export default function MyApplicationsPage() {
  const [search, setSearch] = useState("");
  const filtered = apps.filter((a) => a.ref.toLowerCase().includes(search.toLowerCase()) || a.destination.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-brand-navy">My Applications</h1>
        <Link href="/portal/apply">
          <Button className="gap-2"><Plane className="w-4 h-4" />New Application</Button>
        </Link>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input placeholder="Search by reference..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="space-y-4">
        {filtered.map((app) => (
          <Card key={app.ref} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{app.destination.split(" ")[0]}</div>
                  <div>
                    <p className="font-mono text-xs text-muted">{app.ref}</p>
                    <p className="font-semibold text-brand-navy">{app.destination.slice(4)} — {app.type}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted">
                      <span>Created: {app.created}</span>
                      <span>Updated: {app.updated}</span>
                      <span className="font-medium text-brand-navy">{app.price}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                    {statusLabels[app.status]}
                  </span>
                  <Link href={`/portal/applications/${app.ref}`}>
                    <Button variant="outline" size="sm" className="gap-1 text-xs">
                      <Eye className="w-3.5 h-3.5" /> View
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
