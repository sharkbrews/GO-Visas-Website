"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { Search, Download, Plus, Eye, Send, Printer, CheckCircle, Clock, AlertCircle, FileText, DollarSign } from "lucide-react";

const invoices = [
  { id: "INV-2025-042", ref: "GOV-250528-00042", customer: "Sarah Mitchell", service: "USA · Tourist Visa", amount: 149, date: "28 May 2025", dueDate: "11 Jun 2025", status: "paid" },
  { id: "INV-2025-041", ref: "GOV-250527-00041", customer: "James Okonkwo", service: "Canada · Student Visa", amount: 159, date: "27 May 2025", dueDate: "10 Jun 2025", status: "paid" },
  { id: "INV-2025-040", ref: "GOV-250526-00040", customer: "David Chen", service: "USA · Business Visa", amount: 199, date: "26 May 2025", dueDate: "9 Jun 2025", status: "unpaid" },
  { id: "INV-2025-039", ref: "GOV-250525-00039", customer: "Fatima Hassan", service: "UAE · Tourist Visa", amount: 89, date: "25 May 2025", dueDate: "8 Jun 2025", status: "unpaid" },
  { id: "INV-2025-038", ref: "GOV-250524-00038", customer: "Robert Wilson", service: "Canada · Tourist Visa", amount: 129, date: "24 May 2025", dueDate: "7 Jun 2025", status: "paid" },
  { id: "INV-2025-037", ref: "GOV-250520-00037", customer: "Priya Sharma", service: "Australia · Business", amount: 169, date: "20 May 2025", dueDate: "3 Jun 2025", status: "overdue" },
  { id: "INV-2025-036", ref: "GOV-250518-00036", customer: "Emma Thompson", service: "Japan · Tourist Visa", amount: 139, date: "18 May 2025", dueDate: "1 Jun 2025", status: "paid" },
];

const statusIcon: Record<string, React.ElementType> = { paid: CheckCircle, unpaid: Clock, overdue: AlertCircle };
const statusColor: Record<string, string> = { paid: "bg-green-100 text-green-700", unpaid: "bg-amber-100 text-amber-700", overdue: "bg-red-100 text-red-700" };

export default function AdminInvoicesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const filtered = invoices.filter((i) => {
    const matchesSearch = i.id.toLowerCase().includes(search.toLowerCase()) || i.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const totalRevenue = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const totalUnpaid = invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Invoices</h1>
          <p className="text-sm text-muted mt-1">Generate and manage customer invoices.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => toast.success("Exporting invoices list CSV...")} variant="outline" className="gap-2"><Download className="w-4 h-4" />Export</Button>
          <Button onClick={() => toast.info("Invoice creator is coming soon!")} className="gap-2"><Plus className="w-4 h-4" />Create Invoice</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center"><DollarSign className="w-6 h-6 text-green-600" /></div><div><p className="text-2xl font-bold text-brand-navy">£{totalRevenue}</p><p className="text-xs text-muted">Collected</p></div></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center"><Clock className="w-6 h-6 text-amber-600" /></div><div><p className="text-2xl font-bold text-brand-navy">£{totalUnpaid}</p><p className="text-xs text-muted">Outstanding</p></div></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><FileText className="w-6 h-6 text-blue-600" /></div><div><p className="text-2xl font-bold text-brand-navy">{invoices.length}</p><p className="text-xs text-muted">Total Invoices</p></div></CardContent></Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div>
            <div className="flex gap-2">
              {["", "paid", "unpaid", "overdue"].map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 text-xs font-medium rounded-full capitalize transition-colors ${statusFilter === s ? "bg-brand-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{s || "All"}</button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left font-semibold text-muted py-3 px-4">Invoice</th>
              <th className="text-left font-semibold text-muted py-3 px-4">Customer</th>
              <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Service</th>
              <th className="text-right font-semibold text-muted py-3 px-4">Amount</th>
              <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Due Date</th>
              <th className="text-center font-semibold text-muted py-3 px-4">Status</th>
              <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
            </tr></thead>
            <tbody>
              {filtered.map((inv) => {
                const Icon = statusIcon[inv.status];
                return (
                  <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 px-4"><p className="font-mono text-xs font-semibold text-brand-navy">{inv.id}</p><p className="font-mono text-[10px] text-muted">{inv.ref}</p></td>
                    <td className="py-3 px-4 font-medium">{inv.customer}</td>
                    <td className="py-3 px-4 text-muted text-xs hidden md:table-cell">{inv.service}</td>
                    <td className="py-3 px-4 text-right font-bold text-brand-navy">£{inv.amount}</td>
                    <td className="py-3 px-4 text-xs text-muted hidden lg:table-cell">{inv.dueDate}</td>
                    <td className="py-3 px-4 text-center"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor[inv.status]}`}><Icon className="w-3 h-3" />{inv.status}</span></td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => toast.info(`Previewing Invoice ${inv.id}`)} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)]"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => toast.success(`Invoice ${inv.id} PDF download started!`)} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)]"><Printer className="w-4 h-4" /></button>
                        {inv.status !== "paid" && <button onClick={() => toast.success(`Invoice ${inv.id} payment reminder sent!`)} className="p-1.5 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-[var(--radius-sm)]"><Send className="w-4 h-4" /></button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
