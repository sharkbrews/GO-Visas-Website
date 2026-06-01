"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Star,
  Globe,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface Country {
  id: string;
  name: string;
  isoCode: string;
  flagEmoji: string;
  continent: string;
  isOriginCountry: boolean;
  isDestinationCountry: boolean;
  isFeatured: boolean;
  isActive: boolean;
  processingTimeMin: number;
  processingTimeMax: number;
}

const sampleCountries: Country[] = [
  { id: "1", name: "United Kingdom", isoCode: "GB", flagEmoji: "🇬🇧", continent: "Europe", isOriginCountry: true, isDestinationCountry: false, isFeatured: false, isActive: true, processingTimeMin: 0, processingTimeMax: 0 },
  { id: "2", name: "United States", isoCode: "US", flagEmoji: "🇺🇸", continent: "North America", isOriginCountry: false, isDestinationCountry: true, isFeatured: true, isActive: true, processingTimeMin: 5, processingTimeMax: 15 },
  { id: "3", name: "Canada", isoCode: "CA", flagEmoji: "🇨🇦", continent: "North America", isOriginCountry: false, isDestinationCountry: true, isFeatured: true, isActive: true, processingTimeMin: 7, processingTimeMax: 20 },
  { id: "4", name: "Australia", isoCode: "AU", flagEmoji: "🇦🇺", continent: "Oceania", isOriginCountry: false, isDestinationCountry: true, isFeatured: true, isActive: true, processingTimeMin: 10, processingTimeMax: 25 },
  { id: "5", name: "UAE", isoCode: "AE", flagEmoji: "🇦🇪", continent: "Asia", isOriginCountry: false, isDestinationCountry: true, isFeatured: true, isActive: true, processingTimeMin: 3, processingTimeMax: 7 },
  { id: "6", name: "Japan", isoCode: "JP", flagEmoji: "🇯🇵", continent: "Asia", isOriginCountry: false, isDestinationCountry: true, isFeatured: false, isActive: true, processingTimeMin: 5, processingTimeMax: 14 },
  { id: "7", name: "India", isoCode: "IN", flagEmoji: "🇮🇳", continent: "Asia", isOriginCountry: true, isDestinationCountry: true, isFeatured: false, isActive: true, processingTimeMin: 4, processingTimeMax: 12 },
  { id: "8", name: "Nigeria", isoCode: "NG", flagEmoji: "🇳🇬", continent: "Africa", isOriginCountry: true, isDestinationCountry: false, isFeatured: false, isActive: true, processingTimeMin: 0, processingTimeMax: 0 },
  { id: "9", name: "Pakistan", isoCode: "PK", flagEmoji: "🇵🇰", continent: "Asia", isOriginCountry: true, isDestinationCountry: false, isFeatured: false, isActive: true, processingTimeMin: 0, processingTimeMax: 0 },
  { id: "10", name: "Bangladesh", isoCode: "BD", flagEmoji: "🇧🇩", continent: "Asia", isOriginCountry: true, isDestinationCountry: false, isFeatured: false, isActive: true, processingTimeMin: 0, processingTimeMax: 0 },
];

export default function CountryManagerPage() {
  const [countries, setCountries] = useState<Country[]>(sampleCountries);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCountry, setEditingCountry] = useState<Country | null>(null);
  const [filter, setFilter] = useState<"all" | "origin" | "destination">("all");

  const filtered = countries.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.isoCode.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "origin" && c.isOriginCountry) ||
      (filter === "destination" && c.isDestinationCountry);
    return matchesSearch && matchesFilter;
  });

  const toggleActive = (id: string) => {
    setCountries((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextVal = !c.isActive;
          toast.success(`${c.name} is now ${nextVal ? "active" : "inactive"}`);
          return { ...c, isActive: nextVal };
        }
        return c;
      })
    );
  };

  const toggleFeatured = (id: string) => {
    setCountries((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextVal = !c.isFeatured;
          toast.success(`${c.name} ${nextVal ? "added to" : "removed from"} featured destinations`);
          return { ...c, isFeatured: nextVal };
        }
        return c;
      })
    );
  };

  const handleSave = () => {
    if (editingCountry) {
      toast.success(`${editingCountry.name} updated successfully!`);
    } else {
      toast.success("New country added successfully!");
    }
    setShowModal(false);
  };

  const handleDelete = (id: string, name: string) => {
    setCountries((prev) => prev.filter((c) => c.id !== id));
    toast.success(`${name} deleted successfully!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Country Manager</h1>
          <p className="text-sm text-muted mt-1">Manage origin and destination countries for your visa services.</p>
        </div>
        <Button onClick={() => { setEditingCountry(null); setShowModal(true); }} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Country
        </Button>
      </div>

      {/* Filters Bar */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search countries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              {(["all", "origin", "destination"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors capitalize ${
                    filter === f
                      ? "bg-brand-navy text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f === "all" ? "All" : f}
                </button>
              ))}
            </div>
            <Button onClick={() => toast.success("Exporting countries list CSV...")} variant="outline" size="sm" className="gap-2 ml-auto">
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
                <th className="text-left font-semibold text-muted py-3 px-4">Country</th>
                <th className="text-left font-semibold text-muted py-3 px-4">ISO Code</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Continent</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Origin</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Destination</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Featured</th>
                <th className="text-left font-semibold text-muted py-3 px-4">Processing</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Active</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((country) => (
                <tr
                  key={country.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{country.flagEmoji}</span>
                      <span className="font-medium text-brand-navy">{country.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="outline" className="font-mono text-xs">{country.isoCode}</Badge>
                  </td>
                  <td className="py-3 px-4 text-muted">{country.continent}</td>
                  <td className="py-3 px-4 text-center">
                    {country.isOriginCountry ? (
                      <Badge variant="info" className="text-xs">Origin</Badge>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {country.isDestinationCountry ? (
                      <Badge variant="success" className="text-xs">Dest</Badge>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => toggleFeatured(country.id)} className="inline-flex">
                      <Star
                        className={`w-5 h-5 transition-colors ${
                          country.isFeatured
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200 hover:text-amber-300"
                        }`}
                      />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-muted text-xs">
                    {country.processingTimeMin > 0
                      ? `${country.processingTimeMin}–${country.processingTimeMax} days`
                      : "—"}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => toggleActive(country.id)}>
                      {country.isActive ? (
                        <ToggleRight className="w-6 h-6 text-green-500" />
                      ) : (
                        <ToggleLeft className="w-6 h-6 text-gray-300" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => { setEditingCountry(country); setShowModal(true); }}
                        className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(country.id, country.name)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-muted">Showing {filtered.length} of {countries.length} countries</p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" className="bg-brand-navy text-white border-brand-navy">1</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-navy">
                {editingCountry ? "Edit Country" : "Add New Country"}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Country Name</label>
                  <Input defaultValue={editingCountry?.name} placeholder="e.g., United Kingdom" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">ISO Code</label>
                  <Input defaultValue={editingCountry?.isoCode} placeholder="e.g., GB" maxLength={2} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Flag Emoji</label>
                  <Input defaultValue={editingCountry?.flagEmoji} placeholder="e.g., 🇬🇧" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Continent</label>
                  <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white" defaultValue={editingCountry?.continent}>
                    <option value="">Select...</option>
                    <option>Europe</option>
                    <option>North America</option>
                    <option>South America</option>
                    <option>Asia</option>
                    <option>Africa</option>
                    <option>Oceania</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Min Processing (days)</label>
                  <Input type="number" defaultValue={editingCountry?.processingTimeMin} placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Processing (days)</label>
                  <Input type="number" defaultValue={editingCountry?.processingTimeMax} placeholder="0" />
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked={editingCountry?.isOriginCountry} className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red" />
                  <span className="text-sm">Origin Country</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked={editingCountry?.isDestinationCountry} className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red" />
                  <span className="text-sm">Destination Country</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked={editingCountry?.isFeatured} className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red" />
                  <span className="text-sm">Featured</span>
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Image URL</label>
                <Input placeholder="https://images.unsplash.com/..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">General Information</label>
                <textarea
                  className="w-full h-24 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red"
                  placeholder="Enter country-specific visa information..."
                  defaultValue=""
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex items-center justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave}>
                {editingCountry ? "Save Changes" : "Add Country"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
