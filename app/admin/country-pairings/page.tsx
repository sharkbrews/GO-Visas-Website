"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, ToggleLeft, ToggleRight, ArrowRight, X, Download, Link2 } from "lucide-react";
import { toast } from "sonner";

interface CountryPairing {
  id: string;
  originName: string;
  originFlag: string;
  destinationName: string;
  destinationFlag: string;
  isActive: boolean;
  servicesCount: number;
  notes: string;
}

const samplePairings: CountryPairing[] = [
  { id: "1", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "United States", destinationFlag: "🇺🇸", isActive: true, servicesCount: 3, notes: "Most popular route" },
  { id: "2", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Canada", destinationFlag: "🇨🇦", isActive: true, servicesCount: 3, notes: "" },
  { id: "3", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Australia", destinationFlag: "🇦🇺", isActive: true, servicesCount: 2, notes: "" },
  { id: "4", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "UAE", destinationFlag: "🇦🇪", isActive: true, servicesCount: 2, notes: "Fast processing" },
  { id: "5", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "Japan", destinationFlag: "🇯🇵", isActive: true, servicesCount: 1, notes: "" },
  { id: "6", originName: "United Kingdom", originFlag: "🇬🇧", destinationName: "India", destinationFlag: "🇮🇳", isActive: true, servicesCount: 2, notes: "" },
  { id: "7", originName: "India", originFlag: "🇮🇳", destinationName: "United States", destinationFlag: "🇺🇸", isActive: true, servicesCount: 2, notes: "" },
  { id: "8", originName: "India", originFlag: "🇮🇳", destinationName: "Canada", destinationFlag: "🇨🇦", isActive: true, servicesCount: 2, notes: "" },
  { id: "9", originName: "India", originFlag: "🇮🇳", destinationName: "Australia", destinationFlag: "🇦🇺", isActive: false, servicesCount: 1, notes: "Temporarily paused" },
  { id: "10", originName: "Pakistan", originFlag: "🇵🇰", destinationName: "United States", destinationFlag: "🇺🇸", isActive: true, servicesCount: 1, notes: "" },
  { id: "11", originName: "Pakistan", originFlag: "🇵🇰", destinationName: "UAE", destinationFlag: "🇦🇪", isActive: true, servicesCount: 2, notes: "" },
  { id: "12", originName: "Nigeria", originFlag: "🇳🇬", destinationName: "United States", destinationFlag: "🇺🇸", isActive: true, servicesCount: 1, notes: "" },
  { id: "13", originName: "Nigeria", originFlag: "🇳🇬", destinationName: "Canada", destinationFlag: "🇨🇦", isActive: true, servicesCount: 1, notes: "" },
  { id: "14", originName: "Bangladesh", originFlag: "🇧🇩", destinationName: "UAE", destinationFlag: "🇦🇪", isActive: true, servicesCount: 1, notes: "" },
];

const originCountries = [
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "India", flag: "🇮🇳" },
  { name: "Pakistan", flag: "🇵🇰" },
  { name: "Nigeria", flag: "🇳🇬" },
  { name: "Bangladesh", flag: "🇧🇩" },
];

const destCountries = [
  { name: "United States", flag: "🇺🇸" },
  { name: "Canada", flag: "🇨🇦" },
  { name: "Australia", flag: "🇦🇺" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Japan", flag: "🇯🇵" },
  { name: "India", flag: "🇮🇳" },
  { name: "Singapore", flag: "🇸🇬" },
  { name: "Thailand", flag: "🇹🇭" },
  { name: "Germany", flag: "🇩🇪" },
];

export default function CountryPairingsPage() {
  const [pairings, setPairings] = useState(samplePairings);
  const [search, setSearch] = useState("");
  const [originFilter, setOriginFilter] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = pairings.filter((p) => {
    const matchesSearch =
      p.originName.toLowerCase().includes(search.toLowerCase()) ||
      p.destinationName.toLowerCase().includes(search.toLowerCase()) ||
      p.notes.toLowerCase().includes(search.toLowerCase());
    const matchesOrigin = !originFilter || p.originName === originFilter;
    return matchesSearch && matchesOrigin;
  });

  const toggleActive = (id: string) => {
    setPairings((prev) => prev.map((p) => {
      if (p.id === id) {
        const nextVal = !p.isActive;
        toast.success(`Pairing ${p.originName} → ${p.destinationName} is now ${nextVal ? "active" : "inactive"}`);
        return { ...p, isActive: nextVal };
      }
      return p;
    }));
  };

  const handleSave = () => {
    toast.success("Country pairing created successfully!");
    setShowModal(false);
  };

  const handleDelete = (id: string, origin: string, destination: string) => {
    setPairings((prev) => prev.filter((p) => p.id !== id));
    toast.success(`Pairing ${origin} → ${destination} deleted successfully!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Country Pairings</h1>
          <p className="text-sm text-muted mt-1">Manage origin → destination country combinations for your visa services.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => toast.success("Importing pairings CSV...")} variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Import CSV
          </Button>
          <Button onClick={() => setShowModal(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Pairing
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search pairings..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <select
              className="h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white min-w-[180px]"
              value={originFilter}
              onChange={(e) => setOriginFilter(e.target.value)}
            >
              <option value="">All Origins</option>
              {originCountries.map((c) => (
                <option key={c.name} value={c.name}>{c.flag} {c.name}</option>
              ))}
            </select>
            <Button onClick={() => toast.success("Exporting pairings CSV...")} variant="outline" size="sm" className="gap-2 ml-auto">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-brand-navy">{pairings.length}</p>
            <p className="text-xs text-muted">Total Pairings</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{pairings.filter((p) => p.isActive).length}</p>
            <p className="text-xs text-muted">Active</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{pairings.filter((p) => !p.isActive).length}</p>
            <p className="text-xs text-muted">Inactive</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-brand-red">{pairings.reduce((sum, p) => sum + p.servicesCount, 0)}</p>
            <p className="text-xs text-muted">Total Services</p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left font-semibold text-muted py-3 px-4">Origin</th>
                <th className="text-center font-semibold text-muted py-3 px-4 w-12"></th>
                <th className="text-left font-semibold text-muted py-3 px-4">Destination</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Services</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Notes</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Active</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{p.originFlag}</span>
                      <span className="font-medium text-brand-navy">{p.originName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <ArrowRight className="w-4 h-4 text-gray-300 mx-auto" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{p.destinationFlag}</span>
                      <span className="font-medium text-brand-navy">{p.destinationName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Badge variant="outline" className="text-xs">{p.servicesCount} services</Badge>
                  </td>
                  <td className="py-3 px-4 text-muted text-xs hidden md:table-cell">{p.notes || "—"}</td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => toggleActive(p.id)}>
                      {p.isActive ? <ToggleRight className="w-6 h-6 text-green-500" /> : <ToggleLeft className="w-6 h-6 text-gray-300" />}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => toast.info("Pairing editing is disabled in mockup mode.")} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id, p.originName, p.destinationName)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)] transition-colors">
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
          <p className="text-xs text-muted">Showing {filtered.length} of {pairings.length} pairings</p>
        </div>
      </Card>

      {/* Add Pairing Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2">
                <Link2 className="w-5 h-5" />
                Add Country Pairing
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Origin Country</label>
                <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white">
                  <option value="">Select origin country...</option>
                  {originCountries.map((c) => (
                    <option key={c.name} value={c.name}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination Country</label>
                <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white">
                  <option value="">Select destination country...</option>
                  {destCountries.map((c) => (
                    <option key={c.name} value={c.name}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
                <textarea className="w-full h-20 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Optional notes about this pairing..." />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red" />
                <span className="text-sm text-gray-600">Active</span>
              </label>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave}>Add Pairing</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
