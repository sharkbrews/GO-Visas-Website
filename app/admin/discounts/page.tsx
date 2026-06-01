"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, X, Ticket, Copy } from "lucide-react";
import { toast } from "sonner";

const discounts = [
  { id: "1", code: "WELCOME15", description: "£15 off first application", type: "fixed", value: 15, currency: "GBP", usageLimit: 100, usageCount: 34, expiresAt: "31 Dec 2025", isActive: true },
  { id: "2", code: "SUMMER10", description: "10% off summer applications", type: "percentage", value: 10, currency: "%", usageLimit: 200, usageCount: 67, expiresAt: "31 Aug 2025", isActive: true },
  { id: "3", code: "STUDENT20", description: "£20 off student visas", type: "fixed", value: 20, currency: "GBP", usageLimit: 50, usageCount: 12, expiresAt: "31 Dec 2025", isActive: true },
  { id: "4", code: "REFER25", description: "£25 referral discount", type: "fixed", value: 25, currency: "GBP", usageLimit: null, usageCount: 89, expiresAt: null, isActive: true },
  { id: "5", code: "BLACKFRIDAY", description: "30% off Black Friday", type: "percentage", value: 30, currency: "%", usageLimit: 100, usageCount: 100, expiresAt: "30 Nov 2024", isActive: false },
];

export default function DiscountsPage() {
  const [items, setItems] = useState(discounts);
  const [showModal, setShowModal] = useState(false);

  const toggleActive = (id: string) => {
    setItems((prev) => prev.map((d) => {
      if (d.id === id) {
        const nextVal = !d.isActive;
        toast.success(`Discount code "${d.code}" is now ${nextVal ? "active" : "inactive"}`);
        return { ...d, isActive: nextVal };
      }
      return d;
    }));
  };

  const handleSave = () => {
    toast.success("Discount code created successfully!");
    setShowModal(false);
  };

  const handleDelete = (id: string, code: string) => {
    setItems((prev) => prev.filter((d) => d.id !== id));
    toast.success(`Discount code "${code}" deleted successfully!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Discount Codes</h1><p className="text-sm text-muted mt-1">Create and manage promotional discount codes.</p></div>
        <Button onClick={() => setShowModal(true)} className="gap-2"><Plus className="w-4 h-4" />Create Code</Button>
      </div>

      <div className="space-y-3">
        {items.map((d) => (
          <Card key={d.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0"><Ticket className="w-6 h-6 text-brand-navy" /></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <code className="text-lg font-bold text-brand-red font-mono">{d.code}</code>
                      <button onClick={() => { navigator.clipboard.writeText(d.code); toast.success(`Code "${d.code}" copied to clipboard!`); }} className="p-1 text-gray-400 hover:text-brand-navy"><Copy className="w-3.5 h-3.5" /></button>
                      {!d.isActive && <Badge variant="outline" className="text-xs">Inactive</Badge>}
                    </div>
                    <p className="text-sm text-muted">{d.description}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted">
                      <span className="font-semibold text-brand-navy">{d.type === "fixed" ? `£${d.value}` : `${d.value}%`} off</span>
                      <span>Used: {d.usageCount}{d.usageLimit ? `/${d.usageLimit}` : ""}</span>
                      {d.expiresAt && <span>Expires: {d.expiresAt}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {d.usageLimit && (
                    <div className="w-24">
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-brand-red" style={{ width: `${Math.min(100, (d.usageCount / d.usageLimit) * 100)}%` }} />
                      </div>
                      <p className="text-[10px] text-muted text-center mt-0.5">{Math.round((d.usageCount / d.usageLimit) * 100)}% used</p>
                    </div>
                  )}
                  <button onClick={() => toggleActive(d.id)}>{d.isActive ? <ToggleRight className="w-6 h-6 text-green-500" /> : <ToggleLeft className="w-6 h-6 text-gray-300" />}</button>
                  <button onClick={() => toast.info("Discount editing is disabled in mockup mode.")} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)]"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(d.id, d.code)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)]"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between"><h2 className="text-lg font-bold text-brand-navy">Create Discount Code</h2><button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Code</label><Input placeholder="e.g., SUMMER10" className="font-mono uppercase" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label><Input placeholder="10% off summer applications" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option value="fixed">Fixed Amount (£)</option><option value="percentage">Percentage (%)</option></select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Value</label><Input type="number" placeholder="15" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Usage Limit</label><Input type="number" placeholder="100 (empty = unlimited)" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Expires</label><Input type="date" /></div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave}>Create Code</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
