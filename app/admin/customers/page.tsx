"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Eye, Plus, Mail, Phone, Tags, Download, Edit, ClipboardList, DollarSign } from "lucide-react";
import Link from "next/link";

const customers = [
  { id: "1", name: "Sarah Mitchell", email: "sarah@email.com", phone: "+44 7700 000000", joined: "Jan 2025", apps: 4, totalSpent: "£536", tags: ["VIP", "Returning"], lastApp: "28 May 2025" },
  { id: "2", name: "James Okonkwo", email: "james@email.com", phone: "+44 7700 111111", joined: "Mar 2025", apps: 2, totalSpent: "£328", tags: ["Student"], lastApp: "29 May 2025" },
  { id: "3", name: "Priya Sharma", email: "priya@email.com", phone: "+44 7700 222222", joined: "Feb 2025", apps: 3, totalSpent: "£427", tags: ["Business"], lastApp: "28 May 2025" },
  { id: "4", name: "Mohammed Al-Rashid", email: "mohammed@email.com", phone: "+44 7700 333333", joined: "Apr 2025", apps: 1, totalSpent: "£89", tags: [], lastApp: "26 May 2025" },
  { id: "5", name: "Emma Thompson", email: "emma@email.com", phone: "+44 7700 444444", joined: "Dec 2024", apps: 5, totalSpent: "£695", tags: ["VIP", "Returning"], lastApp: "25 May 2025" },
  { id: "6", name: "David Chen", email: "david@email.com", phone: "+44 7700 555555", joined: "May 2025", apps: 1, totalSpent: "£199", tags: ["Business"], lastApp: "26 May 2025" },
  { id: "7", name: "Fatima Hassan", email: "fatima@email.com", phone: "+44 7700 666666", joined: "May 2025", apps: 1, totalSpent: "£89", tags: [], lastApp: "25 May 2025" },
  { id: "8", name: "Robert Wilson", email: "robert@email.com", phone: "+44 7700 777777", joined: "Jan 2025", apps: 2, totalSpent: "£268", tags: ["Returning"], lastApp: "24 May 2025" },
];

const tagColors: Record<string, string> = {
  VIP: "bg-yellow-100 text-yellow-700",
  Returning: "bg-blue-100 text-blue-700",
  Student: "bg-purple-100 text-purple-700",
  Business: "bg-emerald-100 text-emerald-700",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  const filtered = customers.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !tagFilter || c.tags.includes(tagFilter);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Customer CRM</h1>
          <p className="text-sm text-muted mt-1">Manage customer profiles, tags, and interactions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><Download className="w-4 h-4" />Export</Button>
          <Button className="gap-2"><Plus className="w-4 h-4" />Add Customer</Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-brand-navy">{customers.length}</p><p className="text-xs text-muted">Total Customers</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-green-600">3</p><p className="text-xs text-muted">New This Month</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-brand-red">£2,631</p><p className="text-xs text-muted">Total Revenue</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-purple-600">2.4</p><p className="text-xs text-muted">Avg. Apps/Customer</p></CardContent></Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="flex gap-2">
              {["", "VIP", "Returning", "Student", "Business"].map((t) => (
                <button key={t} onClick={() => setTagFilter(t)} className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${tagFilter === t ? "bg-brand-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {t || "All"}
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
                <th className="text-left font-semibold text-muted py-3 px-4">Customer</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Contact</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Applications</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Revenue</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Tags</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Last App</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-navy flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-brand-navy">{c.name}</p>
                        <p className="text-xs text-muted">Since {c.joined}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 hidden md:table-cell">
                    <p className="text-xs flex items-center gap-1"><Mail className="w-3 h-3 text-gray-400" />{c.email}</p>
                    <p className="text-xs flex items-center gap-1 mt-0.5"><Phone className="w-3 h-3 text-gray-400" />{c.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-center font-semibold text-brand-navy">{c.apps}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-brand-navy">{c.totalSpent}</td>
                  <td className="py-3.5 px-4 hidden lg:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {c.tags.map((t) => (
                        <span key={t} className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${tagColors[t] || "bg-gray-100 text-gray-600"}`}>{t}</span>
                      ))}
                      {c.tags.length === 0 && <span className="text-gray-300 text-xs">—</span>}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-muted hidden lg:table-cell">{c.lastApp}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Button variant="ghost" size="sm" className="gap-1 text-xs"><Eye className="w-3.5 h-3.5" />View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
