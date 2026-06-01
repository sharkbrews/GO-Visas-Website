"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  DollarSign,
  Users,
  FileText,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  ChevronDown,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Sample data
const statusData = [
  { name: "Draft", count: 12, fill: "#9CA3AF" },
  { name: "Submitted", count: 28, fill: "#3B82F6" },
  { name: "Pending", count: 15, fill: "#F59E0B" },
  { name: "Review", count: 8, fill: "#8B5CF6" },
  { name: "Embassy", count: 5, fill: "#6366F1" },
  { name: "Approved", count: 42, fill: "#22C55E" },
  { name: "Rejected", count: 3, fill: "#EF4444" },
];

const revenueData = [
  { month: "Jan", revenue: 12400 },
  { month: "Feb", revenue: 15600 },
  { month: "Mar", revenue: 13200 },
  { month: "Apr", revenue: 18900 },
  { month: "May", revenue: 22100 },
  { month: "Jun", revenue: 19800 },
  { month: "Jul", revenue: 24500 },
  { month: "Aug", revenue: 21300 },
  { month: "Sep", revenue: 26800 },
  { month: "Oct", revenue: 23400 },
  { month: "Nov", revenue: 28900 },
  { month: "Dec", revenue: 31200 },
];

const destinationData = [
  { name: "USA", value: 35, fill: "#C8102E" },
  { name: "Canada", value: 25, fill: "#002868" },
  { name: "Australia", value: 20, fill: "#3B82F6" },
  { name: "UAE", value: 15, fill: "#F59E0B" },
  { name: "Japan", value: 10, fill: "#8B5CF6" },
  { name: "Others", value: 8, fill: "#6B7280" },
];

const recentApplications = [
  { ref: "GOV-250528-00042", customer: "Sarah Mitchell", destination: "USA", type: "Tourist", status: "SUBMITTED", date: "28 May 2025" },
  { ref: "GOV-250527-00041", customer: "James Okonkwo", destination: "Canada", type: "Student", status: "UNDER_REVIEW", date: "27 May 2025" },
  { ref: "GOV-250527-00040", customer: "Priya Sharma", destination: "Australia", type: "Business", status: "APPROVED", date: "27 May 2025" },
  { ref: "GOV-250526-00039", customer: "Mohammed Al-Rashid", destination: "UAE", type: "Tourist", status: "DOCUMENTS_PENDING", date: "26 May 2025" },
  { ref: "GOV-250525-00038", customer: "Emma Thompson", destination: "Japan", type: "Tourist", status: "COMPLETED", date: "25 May 2025" },
];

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

export default function AdminDashboard() {
  const [dateRange, setDateRange] = useState("month");

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Dashboard Overview</h1>
          <p className="text-sm text-muted mt-1">Welcome back, Admin. Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white border border-gray-200 rounded-[var(--radius-md)] overflow-hidden">
            {["today", "week", "month", "custom"].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-3 py-2 text-xs font-medium capitalize transition-colors ${
                  dateRange === range
                    ? "bg-brand-navy text-white"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                {range === "custom" ? "Custom" : `This ${range}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: "Total Applications", value: "113", change: "+12%", up: true, icon: ClipboardList, color: "text-blue-600 bg-blue-50" },
          { label: "Pending Review", value: "23", change: "+5", up: true, icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "Approved This Month", value: "42", change: "+18%", up: true, icon: CheckCircle, color: "text-green-600 bg-green-50" },
          { label: "Revenue (This Month)", value: "£31.2K", change: "+8%", up: true, icon: DollarSign, color: "text-emerald-600 bg-emerald-50" },
          { label: "New Customers", value: "34", change: "+22%", up: true, icon: Users, color: "text-purple-600 bg-purple-50" },
          { label: "Outstanding Invoices", value: "£4.8K", change: "7 unpaid", up: false, icon: FileText, color: "text-red-600 bg-red-50" },
        ].map(({ label, value, change, up, icon: Icon, color }) => (
          <Card key={label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${up ? "text-green-600" : "text-red-500"}`}>
                  {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {change}
                </div>
              </div>
              <p className="text-2xl font-bold text-brand-navy">{value}</p>
              <p className="text-xs text-muted mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Applications by Status */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-brand-navy">Applications by Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={statusData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6B7280" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Over Time */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-brand-navy">Revenue Over 12 Months</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} tickFormatter={(v) => `£${(v / 1000).toFixed(0)}K`} />
                <Tooltip
                  formatter={(value) => [`£${Number(value).toLocaleString()}`, "Revenue"]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#C8102E"
                  strokeWidth={3}
                  dot={{ fill: "#C8102E", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: "#C8102E" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Destinations Pie Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-brand-navy">Top Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={destinationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {destinationData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #e5e7eb",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {destinationData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.fill }} />
                  <span className="text-muted">{d.name}</span>
                  <span className="font-medium ml-auto">{d.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold text-brand-navy">Recent Applications</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-brand-red">
              View All →
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left font-medium text-muted py-3 px-2">Ref No</th>
                    <th className="text-left font-medium text-muted py-3 px-2">Customer</th>
                    <th className="text-left font-medium text-muted py-3 px-2 hidden sm:table-cell">Destination</th>
                    <th className="text-left font-medium text-muted py-3 px-2">Status</th>
                    <th className="text-left font-medium text-muted py-3 px-2 hidden md:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentApplications.map((app) => (
                    <tr key={app.ref} className="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <td className="py-3 px-2 font-mono text-xs text-brand-navy font-medium">{app.ref}</td>
                      <td className="py-3 px-2">{app.customer}</td>
                      <td className="py-3 px-2 hidden sm:table-cell text-muted">{app.destination} · {app.type}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                          {statusLabels[app.status]}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-muted hidden md:table-cell">{app.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card className="border-0 shadow-sm border-l-4 border-l-amber-400">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-sm text-brand-navy mb-1">Attention Required</h4>
              <ul className="space-y-1 text-sm text-muted">
                <li>• 3 applications have been pending for more than 7 days</li>
                <li>• 5 documents are awaiting verification</li>
                <li>• 2 invoices are past due date</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
