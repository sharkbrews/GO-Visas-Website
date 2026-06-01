"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  FileText,
  ArrowRight,
  Bell,
  Plus,
  Plane,
  Eye,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const myApplications = [
  { ref: "GOV-250528-00042", destination: "🇺🇸 United States", type: "Tourist Visa", status: "UNDER_REVIEW", lastUpdate: "29 May 2025", progress: 60 },
  { ref: "GOV-250520-00035", destination: "🇨🇦 Canada", type: "Student Visa", status: "DOCUMENTS_PENDING", lastUpdate: "20 May 2025", progress: 35 },
  { ref: "GOV-250410-00028", destination: "🇦🇪 UAE", type: "Tourist Visa", status: "COMPLETED", lastUpdate: "15 Apr 2025", progress: 100 },
];

const recentNotifications = [
  { message: "Your US Tourist Visa application is now under review", time: "2 hours ago", unread: true },
  { message: "Additional documents required for Canada Student Visa", time: "1 day ago", unread: true },
  { message: "Payment of £149.00 received — Invoice #INV-2025-042", time: "3 days ago", unread: false },
  { message: "Your UAE Tourist Visa has been approved!", time: "1 week ago", unread: false },
];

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
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  DOCUMENTS_PENDING: "Docs Pending",
  UNDER_REVIEW: "Under Review",
  AWAITING_EMBASSY: "At Embassy",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  COMPLETED: "Completed",
};

export default function PortalDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Welcome back, Sarah 👋</h1>
          <p className="text-sm text-muted mt-1">Here&apos;s an overview of your visa applications.</p>
        </div>
        <Link href="/portal/apply">
          <Button className="gap-2 shadow-lg shadow-red-500/20">
            <Plus className="w-4 h-4" />
            Start New Application
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Applications", value: "3", icon: ClipboardList, color: "text-blue-600 bg-blue-50" },
          { label: "In Progress", value: "2", icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "Approved", value: "1", icon: CheckCircle, color: "text-green-600 bg-green-50" },
          { label: "Pending Action", value: "1", icon: AlertCircle, color: "text-red-600 bg-red-50" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-navy">{value}</p>
                <p className="text-xs text-muted">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Applications & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Applications */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-brand-navy flex items-center gap-2">
              <Plane className="w-5 h-5 text-brand-red" />
              My Applications
            </CardTitle>
            <Link href="/portal/applications">
              <Button variant="ghost" size="sm" className="text-xs text-brand-red gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myApplications.map((app) => (
                <div key={app.ref} className="border border-gray-100 rounded-[var(--radius-lg)] p-4 hover:border-gray-200 hover:shadow-sm transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <p className="font-mono text-xs text-muted">{app.ref}</p>
                      <p className="font-semibold text-brand-navy">{app.destination} — {app.type}</p>
                    </div>
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                      {statusLabels[app.status]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted">Last update: {app.lastUpdate}</span>
                    <span className="text-xs font-medium text-brand-navy">{app.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${
                        app.progress >= 100
                          ? "bg-green-500"
                          : app.progress >= 50
                          ? "bg-brand-red"
                          : "bg-amber-400"
                      }`}
                      style={{ width: `${app.progress}%` }}
                    />
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link href={`/portal/applications/${app.ref}`}>
                      <Button variant="outline" size="sm" className="gap-1 text-xs">
                        <Eye className="w-3.5 h-3.5" /> View Details
                      </Button>
                    </Link>
                    {app.status === "DOCUMENTS_PENDING" && (
                      <Link href="/portal/documents">
                        <Button size="sm" className="gap-1 text-xs">
                          <FileText className="w-3.5 h-3.5" /> Upload Docs
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-brand-navy flex items-center gap-2">
              <Bell className="w-5 h-5 text-brand-red" />
              Notifications
            </CardTitle>
            <Link href="/portal/notifications">
              <Button variant="ghost" size="sm" className="text-xs text-brand-red gap-1">
                See All <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentNotifications.map((n, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-[var(--radius-md)] ${n.unread ? "bg-red-50/50" : "hover:bg-gray-50"} transition-colors`}>
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? "bg-brand-red" : "bg-gray-200"}`} />
                  <div>
                    <p className={`text-sm leading-snug ${n.unread ? "font-medium text-brand-navy" : "text-gray-600"}`}>{n.message}</p>
                    <p className="text-xs text-muted mt-1">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Start New Application", desc: "Apply for a visa to a new destination", icon: Plus, href: "/portal/apply", color: "bg-brand-red" },
          { label: "Track My Application", desc: "Check the status of your application", icon: Eye, href: "/portal/applications", color: "bg-brand-navy" },
          { label: "Need Help?", desc: "Chat with our support team on WhatsApp", icon: FileText, href: "https://wa.me/442012345678", color: "bg-green-600" },
        ].map(({ label, desc, icon: Icon, href, color }) => (
          <Link key={label} href={href}>
            <Card className="border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-navy group-hover:text-brand-red transition-colors">{label}</h3>
                  <p className="text-xs text-muted">{desc}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
