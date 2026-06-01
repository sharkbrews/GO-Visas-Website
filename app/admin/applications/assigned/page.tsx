"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, User, Clock } from "lucide-react";

const assigned = [
  { ref: "GOV-250530-00045", name: "Sarah Mitchell", dest: "🇺🇸 USA · Tourist", status: "SUBMITTED", date: "30 May 2025" },
  { ref: "GOV-250526-00040", name: "David Chen", dest: "🇺🇸 USA · Business", status: "UNDER_REVIEW", date: "26 May 2025" },
  { ref: "GOV-250525-00040", name: "Priya Sharma", dest: "🇦🇺 Australia · Business", status: "UNDER_REVIEW", date: "25 May 2025" },
  { ref: "GOV-250518-00037", name: "Amira Patel", dest: "🇺🇸 USA · Tourist", status: "APPROVED", date: "18 May 2025" },
];

const statusColors: Record<string, string> = { SUBMITTED: "bg-blue-100 text-blue-700", UNDER_REVIEW: "bg-purple-100 text-purple-700", APPROVED: "bg-green-100 text-green-700" };
const statusLabels: Record<string, string> = { SUBMITTED: "Submitted", UNDER_REVIEW: "Under Review", APPROVED: "Approved" };

export default function AssignedPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-brand-navy">My Assigned Applications</h1><p className="text-sm text-muted mt-1">Applications currently assigned to you.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-brand-navy">{assigned.length}</p><p className="text-xs text-muted">Total Assigned</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-amber-600">{assigned.filter((a) => a.status !== "APPROVED").length}</p><p className="text-xs text-muted">In Progress</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-green-600">{assigned.filter((a) => a.status === "APPROVED").length}</p><p className="text-xs text-muted">Completed</p></CardContent></Card>
      </div>
      <div className="space-y-3">
        {assigned.map((app) => (
          <Card key={app.ref} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-muted">{app.ref}</p>
                <p className="font-semibold text-brand-navy">{app.name}</p>
                <p className="text-sm text-muted">{app.dest}</p>
                <p className="text-xs text-muted mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />{app.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>{statusLabels[app.status]}</span>
                <Button variant="outline" size="sm" className="gap-1 text-xs"><Eye className="w-3.5 h-3.5" />View</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
