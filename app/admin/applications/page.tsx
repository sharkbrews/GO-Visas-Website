"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download, Plus, Eye, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

const statusColors: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  SUBMITTED: "bg-blue-100 text-blue-700",
  DOCUMENTS_PENDING: "bg-amber-100 text-amber-700",
  UNDER_REVIEW: "bg-purple-100 text-purple-700",
  AWAITING_EMBASSY: "bg-indigo-100 text-indigo-700",
  APPROVED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-500",
  COMPLETED: "bg-emerald-100 text-emerald-700",
};

const statusLabels: Record<string, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  DOCUMENTS_PENDING: "Docs Pending",
  UNDER_REVIEW: "Under Review",
  AWAITING_EMBASSY: "At Embassy",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
  COMPLETED: "Completed",
};

const applications = [
  { ref: "GOV-250530-00045", customer: "Sarah Mitchell", email: "sarah@email.com", origin: "UK", destination: "USA", type: "Tourist", agent: "John D.", status: "SUBMITTED", date: "30 May 2025" },
  { ref: "GOV-250529-00044", customer: "James Okonkwo", email: "james@email.com", origin: "Nigeria", destination: "Canada", type: "Student", agent: "Jane S.", status: "UNDER_REVIEW", date: "29 May 2025" },
  { ref: "GOV-250528-00043", customer: "Priya Sharma", email: "priya@email.com", origin: "India", destination: "Australia", type: "Business", agent: "John D.", status: "APPROVED", date: "28 May 2025" },
  { ref: "GOV-250528-00042", customer: "Mohammed Al-Rashid", email: "mohammed@email.com", origin: "Pakistan", destination: "UAE", type: "Tourist", agent: "—", status: "DOCUMENTS_PENDING", date: "28 May 2025" },
  { ref: "GOV-250527-00041", customer: "Emma Thompson", email: "emma@email.com", origin: "UK", destination: "Japan", type: "Tourist", agent: "Jane S.", status: "COMPLETED", date: "27 May 2025" },
  { ref: "GOV-250526-00040", customer: "David Chen", email: "david@email.com", origin: "UK", destination: "USA", type: "Business", agent: "John D.", status: "AWAITING_EMBASSY", date: "26 May 2025" },
  { ref: "GOV-250525-00039", customer: "Fatima Hassan", email: "fatima@email.com", origin: "Bangladesh", destination: "UAE", type: "Tourist", agent: "—", status: "DRAFT", date: "25 May 2025" },
  { ref: "GOV-250524-00038", customer: "Robert Wilson", email: "robert@email.com", origin: "UK", destination: "Canada", type: "Tourist", agent: "Jane S.", status: "REJECTED", date: "24 May 2025" },
];

export default function ApplicationsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);

  const filtered = applications.filter((app) => {
    const matchesSearch =
      app.ref.toLowerCase().includes(search.toLowerCase()) ||
      app.customer.toLowerCase().includes(search.toLowerCase()) ||
      app.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(app.status);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">All Applications</h1>
          <p className="text-sm text-muted mt-1">Manage and track all visa applications.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Application
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search by ref, name, email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="flex flex-wrap gap-2">
              {["SUBMITTED", "DOCUMENTS_PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setStatusFilter((prev) =>
                      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
                    );
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                    statusFilter.includes(s)
                      ? statusColors[s]
                      : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                  }`}
                >
                  {statusLabels[s]}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left font-semibold text-muted py-3 px-4">Ref No</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Customer</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Route</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Visa Type</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Agent</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Status</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Date</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.ref} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors cursor-pointer">
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-brand-navy">{app.ref}</td>
                  <td className="py-3.5 px-4">
                    <div>
                      <p className="font-medium">{app.customer}</p>
                      <p className="text-xs text-muted">{app.email}</p>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-muted hidden md:table-cell">{app.origin} → {app.destination}</td>
                  <td className="py-3.5 px-4 hidden lg:table-cell">
                    <Badge variant="outline" className="text-xs">{app.type}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-muted hidden lg:table-cell">{app.agent}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                      {statusLabels[app.status]}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-muted hidden md:table-cell text-xs">{app.date}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Button variant="ghost" size="sm" className="gap-1 text-xs">
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Rows per page:</span>
            <select defaultValue="25" className="text-xs border border-gray-200 rounded px-2 py-1">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">1-{filtered.length} of {filtered.length}</span>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="w-8 h-8" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-8 h-8" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
