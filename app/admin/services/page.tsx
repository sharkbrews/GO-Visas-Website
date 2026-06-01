"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, ToggleLeft, ToggleRight, X, Download, DollarSign, Zap, Clock } from "lucide-react";
import { toast } from "sonner";

interface Service {
  id: string;
  originName: string;
  originFlag: string;
  destinationName: string;
  destinationFlag: string;
  visaType: string;
  visaIcon: string;
  price: number;
  currency: string;
  processingDays: number;
  expeditedPrice: number | null;
  expeditedDays: number | null;
  isActive: boolean;
}

const sampleServices: Service[] = [
  { id: "1", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "United States", destinationFlag: "🇺🇸", visaType: "Tourist Visa", visaIcon: "🏖️", price: 149, currency: "GBP", processingDays: 10, expeditedPrice: 249, expeditedDays: 5, isActive: true },
  { id: "2", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "United States", destinationFlag: "🇺🇸", visaType: "Business Visa", visaIcon: "💼", price: 199, currency: "GBP", processingDays: 12, expeditedPrice: 349, expeditedDays: 5, isActive: true },
  { id: "3", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "United States", destinationFlag: "🇺🇸", visaType: "Student Visa", visaIcon: "🎓", price: 179, currency: "GBP", processingDays: 15, expeditedPrice: null, expeditedDays: null, isActive: true },
  { id: "4", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Canada", destinationFlag: "🇨🇦", visaType: "Tourist Visa", visaIcon: "🏖️", price: 129, currency: "GBP", processingDays: 12, expeditedPrice: 229, expeditedDays: 5, isActive: true },
  { id: "5", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Canada", destinationFlag: "🇨🇦", visaType: "Student Visa", visaIcon: "🎓", price: 159, currency: "GBP", processingDays: 20, expeditedPrice: null, expeditedDays: null, isActive: true },
  { id: "6", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Australia", destinationFlag: "🇦🇺", visaType: "Tourist Visa", visaIcon: "🏖️", price: 169, currency: "GBP", processingDays: 15, expeditedPrice: 299, expeditedDays: 7, isActive: true },
  { id: "7", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "UAE", destinationFlag: "🇦🇪", visaType: "Tourist Visa", visaIcon: "🏖️", price: 89, currency: "GBP", processingDays: 5, expeditedPrice: 149, expeditedDays: 2, isActive: true },
  { id: "8", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Japan", destinationFlag: "🇯🇵", visaType: "Tourist Visa", visaIcon: "🏖️", price: 139, currency: "GBP", processingDays: 10, expeditedPrice: null, expeditedDays: null, isActive: true },
  { id: "9", originName: "India", originFlag: "🇮🇳", destinationName: "United States", destinationFlag: "🇺🇸", visaType: "Tourist Visa", visaIcon: "🏖️", price: 159, currency: "GBP", processingDays: 12, expeditedPrice: 279, expeditedDays: 5, isActive: true },
  { id: "10", originName: "India", originFlag: "🇮🇳", destinationName: "Canada", destinationFlag: "🇨🇦", visaType: "Student Visa", visaIcon: "🎓", price: 169, currency: "GBP", processingDays: 20, expeditedPrice: null, expeditedDays: null, isActive: false },
];

export default function ServicePricingPage() {
  const [services, setServices] = useState(sampleServices);
  const [search, setSearch] = useState("");
  const [pairingFilter, setPairingFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);

  const uniquePairings = Array.from(new Set(services.map((s) => `${s.originFlag} ${s.originName} → ${s.destinationFlag} ${s.destinationName}`)));

  const filtered = services.filter((s) => {
    const matchesSearch = s.visaType.toLowerCase().includes(search.toLowerCase()) || s.destinationName.toLowerCase().includes(search.toLowerCase()) || s.originName.toLowerCase().includes(search.toLowerCase());
    const pairingStr = `${s.originFlag} ${s.originName} → ${s.destinationFlag} ${s.destinationName}`;
    const matchesPairing = !pairingFilter || pairingStr === pairingFilter;
    return matchesSearch && matchesPairing;
  });

  const toggleActive = (id: string) => {
    setServices((prev) => prev.map((s) => {
      if (s.id === id) {
        const nextVal = !s.isActive;
        toast.success(`Service for ${s.visaType} is now ${nextVal ? "active" : "inactive"}`);
        return { ...s, isActive: nextVal };
      }
      return s;
    }));
  };

  const handleSave = () => {
    if (editing) {
      toast.success(`${editing.visaType} service pricing updated successfully!`);
    } else {
      toast.success("New visa service pricing added successfully!");
    }
    setShowModal(false);
  };

  const handleDelete = (id: string, visaType: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
    toast.success(`Service for ${visaType} deleted successfully!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Service Pricing</h1>
          <p className="text-sm text-muted mt-1">Manage visa service pricing, processing times, and expedited options per country pairing.</p>
        </div>
        <Button onClick={() => { setEditing(null); setShowModal(true); }} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Service
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <select
              className="h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white min-w-[240px]"
              value={pairingFilter}
              onChange={(e) => setPairingFilter(e.target.value)}
            >
              <option value="">All Country Pairings</option>
              {uniquePairings.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <Button onClick={() => toast.success("Exporting service pricing CSV...")} variant="outline" size="sm" className="gap-2 ml-auto">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left font-semibold text-muted py-3 px-4">Route</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Visa Type</th>
                <th className="text-right font-semibold text-muted py-3 px-4">
                  <div className="flex items-center gap-1 justify-end"><DollarSign className="w-3 h-3" />Price</div>
                </th>
                <th className="text-right font-semibold text-muted py-3 px-4 hidden md:table-cell">
                  <div className="flex items-center gap-1 justify-end"><Clock className="w-3 h-3" />Processing</div>
                </th>
                <th className="text-right font-semibold text-muted py-3 px-4 hidden lg:table-cell">
                  <div className="flex items-center gap-1 justify-end"><Zap className="w-3 h-3" />Expedited</div>
                </th>
                <th className="text-center font-semibold text-muted py-3 px-4">Active</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-base">{s.originFlag}</span>
                      <span className="text-gray-400">→</span>
                      <span className="text-base">{s.destinationFlag}</span>
                      <span className="font-medium text-brand-navy ml-1 hidden sm:inline">{s.destinationName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span>{s.visaIcon}</span>
                      <span className="font-medium">{s.visaType}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="font-bold text-brand-navy">£{s.price}</span>
                  </td>
                  <td className="py-3 px-4 text-right hidden md:table-cell text-muted">
                    {s.processingDays} days
                  </td>
                  <td className="py-3 px-4 text-right hidden lg:table-cell">
                    {s.expeditedPrice ? (
                      <div>
                        <span className="font-semibold text-brand-red">£{s.expeditedPrice}</span>
                        <span className="text-muted text-xs ml-1">({s.expeditedDays}d)</span>
                      </div>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => toggleActive(s.id)}>
                      {s.isActive ? <ToggleRight className="w-6 h-6 text-green-500" /> : <ToggleLeft className="w-6 h-6 text-gray-300" />}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setEditing(s); setShowModal(true); }} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(s.id, s.visaType)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)] transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-muted">Showing {filtered.length} of {services.length} services</p>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-navy">{editing ? "Edit Service" : "Add New Service"}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Country Pairing</label>
                <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white" defaultValue={editing ? `${editing.originName} → ${editing.destinationName}` : ""}>
                  <option value="">Select pairing...</option>
                  {uniquePairings.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Visa Type</label>
                <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white" defaultValue={editing?.visaType}>
                  <option value="">Select visa type...</option>
                  <option>Tourist Visa</option>
                  <option>Business Visa</option>
                  <option>Student Visa</option>
                  <option>Family Visa</option>
                  <option>Medical Visa</option>
                  <option>Transit Visa</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (£)</label>
                  <Input type="number" defaultValue={editing?.price} placeholder="149" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Processing Days</label>
                  <Input type="number" defaultValue={editing?.processingDays} placeholder="10" />
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" /> Expedited Option (optional)
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Expedited Price (£)</label>
                    <Input type="number" defaultValue={editing?.expeditedPrice || ""} placeholder="249" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Expedited Days</label>
                    <Input type="number" defaultValue={editing?.expeditedDays || ""} placeholder="5" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Requirements</label>
                <textarea className="w-full h-24 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Document requirements for this service..." />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave}>{editing ? "Save Changes" : "Add Service"}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
