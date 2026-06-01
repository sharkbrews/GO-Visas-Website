"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Eye, CreditCard, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const invoices = [
  { id: "INV-2025-042", ref: "GOV-250528-00042", destination: "🇺🇸 United States · Tourist Visa", amount: "£149.00", date: "28 May 2025", status: "paid", method: "Visa •••• 4242" },
  { id: "INV-2025-035", ref: "GOV-250520-00035", destination: "🇨🇦 Canada · Student Visa", amount: "£159.00", date: "20 May 2025", status: "paid", method: "Visa •••• 4242" },
  { id: "INV-2025-028", ref: "GOV-250410-00028", destination: "🇦🇪 UAE · Tourist Visa", amount: "£89.00", date: "10 Apr 2025", status: "paid", method: "Mastercard •••• 8888" },
  { id: "INV-2025-015", ref: "GOV-250301-00015", destination: "🇯🇵 Japan · Tourist Visa", amount: "£139.00", date: "1 Mar 2025", status: "paid", method: "Visa •••• 4242" },
];

const statusIcon: Record<string, React.ElementType> = { paid: CheckCircle, pending: Clock, overdue: AlertCircle };
const statusColor: Record<string, string> = { paid: "text-green-600", pending: "text-amber-600", overdue: "text-red-600" };

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-brand-navy">My Invoices</h1>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-5 text-center"><p className="text-2xl font-bold text-brand-navy">£536.00</p><p className="text-xs text-muted">Total Paid</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 text-center"><p className="text-2xl font-bold text-green-600">4</p><p className="text-xs text-muted">Invoices Paid</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-5 text-center"><p className="text-2xl font-bold text-amber-600">0</p><p className="text-xs text-muted">Pending</p></CardContent></Card>
      </div>

      {/* Invoice List */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left font-semibold text-muted py-3 px-4">Invoice</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Service</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Amount</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Date</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Payment Method</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Status</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => {
                const StatusIcon = statusIcon[inv.status];
                return (
                  <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-mono text-xs font-semibold text-brand-navy">{inv.id}</p>
                      <p className="font-mono text-[10px] text-muted">{inv.ref}</p>
                    </td>
                    <td className="py-3.5 px-4 text-sm">{inv.destination}</td>
                    <td className="py-3.5 px-4 text-right font-bold text-brand-navy">{inv.amount}</td>
                    <td className="py-3.5 px-4 text-muted text-xs hidden md:table-cell">{inv.date}</td>
                    <td className="py-3.5 px-4 text-xs text-muted hidden lg:table-cell">
                      <span className="flex items-center gap-1"><CreditCard className="w-3 h-3" />{inv.method}</span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium capitalize ${statusColor[inv.status]}`}>
                        <StatusIcon className="w-3.5 h-3.5" />{inv.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="gap-1 text-xs"
                        onClick={() => toast.success(`Invoice ${inv.id} PDF download started!`)}
                      >
                        <Download className="w-3.5 h-3.5" /> PDF
                      </Button>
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
