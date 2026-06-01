"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { Search, Download, CheckCircle, CreditCard, DollarSign, ArrowDownRight } from "lucide-react";

const payments = [
  { id: "PAY-001", invoice: "INV-2025-042", customer: "Sarah Mitchell", amount: 149, method: "Visa •••• 4242", date: "28 May 2025", stripeId: "pi_3N...abc" },
  { id: "PAY-002", invoice: "INV-2025-041", customer: "James Okonkwo", amount: 159, method: "Visa •••• 4242", date: "27 May 2025", stripeId: "pi_3N...def" },
  { id: "PAY-003", invoice: "INV-2025-038", customer: "Robert Wilson", amount: 129, method: "Mastercard •••• 8888", date: "24 May 2025", stripeId: "pi_3N...ghi" },
  { id: "PAY-004", invoice: "INV-2025-036", customer: "Emma Thompson", amount: 139, method: "Visa •••• 4242", date: "18 May 2025", stripeId: "pi_3N...jkl" },
  { id: "PAY-005", invoice: "INV-2025-028", customer: "Priya Sharma", amount: 89, method: "Visa •••• 1111", date: "10 Apr 2025", stripeId: "pi_3N...mno" },
];

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const filtered = payments.filter((p) => p.customer.toLowerCase().includes(search.toLowerCase()) || p.invoice.toLowerCase().includes(search.toLowerCase()));
  const total = payments.reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Payments</h1><p className="text-sm text-muted mt-1">View all Stripe payment transactions.</p></div>
        <Button onClick={() => toast.success("Exporting payments transaction log...")} variant="outline" className="gap-2"><Download className="w-4 h-4" />Export</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center"><DollarSign className="w-6 h-6 text-green-600" /></div><div><p className="text-2xl font-bold text-brand-navy">£{total}</p><p className="text-xs text-muted">Total Received</p></div></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><CreditCard className="w-6 h-6 text-blue-600" /></div><div><p className="text-2xl font-bold text-brand-navy">{payments.length}</p><p className="text-xs text-muted">Transactions</p></div></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center"><ArrowDownRight className="w-6 h-6 text-purple-600" /></div><div><p className="text-2xl font-bold text-brand-navy">0</p><p className="text-xs text-muted">Refunds</p></div></CardContent></Card>
      </div>
      <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Search payments..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div>
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left font-semibold text-muted py-3 px-4">Payment ID</th>
              <th className="text-left font-semibold text-muted py-3 px-4">Customer</th>
              <th className="text-right font-semibold text-muted py-3 px-4">Amount</th>
              <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Method</th>
              <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Stripe ID</th>
              <th className="text-left font-semibold text-muted py-3 px-4">Date</th>
              <th className="text-center font-semibold text-muted py-3 px-4">Status</th>
            </tr></thead>
            <tbody>{filtered.map((p) => (
              <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4"><p className="font-mono text-xs font-semibold text-brand-navy">{p.id}</p><p className="font-mono text-[10px] text-muted">{p.invoice}</p></td>
                <td className="py-3 px-4 font-medium">{p.customer}</td>
                <td className="py-3 px-4 text-right font-bold text-brand-navy">£{p.amount}</td>
                <td className="py-3 px-4 text-xs text-muted hidden md:table-cell flex items-center gap-1"><CreditCard className="w-3 h-3 inline" /> {p.method}</td>
                <td className="py-3 px-4 font-mono text-[10px] text-muted hidden lg:table-cell">{p.stripeId}</td>
                <td className="py-3 px-4 text-xs text-muted">{p.date}</td>
                <td className="py-3 px-4 text-center"><Badge variant="success" className="text-xs gap-1"><CheckCircle className="w-3 h-3" />Success</Badge></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
