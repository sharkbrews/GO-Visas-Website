"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, ToggleLeft, ToggleRight, GripVertical, X } from "lucide-react";
import { toast } from "sonner";

interface VisaType {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  isActive: boolean;
  sortOrder: number;
}

const sampleVisaTypes: VisaType[] = [
  { id: "1", name: "Tourist Visa", slug: "tourist-visa", description: "For leisure travel and holidays", icon: "🏖️", isActive: true, sortOrder: 1 },
  { id: "2", name: "Business Visa", slug: "business-visa", description: "For meetings, conferences and business", icon: "💼", isActive: true, sortOrder: 2 },
  { id: "3", name: "Student Visa", slug: "student-visa", description: "For education and academic studies", icon: "🎓", isActive: true, sortOrder: 3 },
  { id: "4", name: "Family Visa", slug: "family-visa", description: "For family reunification and visits", icon: "👨‍👩‍👧‍👦", isActive: true, sortOrder: 4 },
  { id: "5", name: "Medical Visa", slug: "medical-visa", description: "For medical treatment abroad", icon: "🏥", isActive: true, sortOrder: 5 },
  { id: "6", name: "Transit Visa", slug: "transit-visa", description: "For passing through a country", icon: "✈️", isActive: false, sortOrder: 6 },
  { id: "7", name: "Working Holiday", slug: "working-holiday", description: "For working holidays and gap years", icon: "🌍", isActive: false, sortOrder: 7 },
];

export default function VisaTypesPage() {
  const [visaTypes, setVisaTypes] = useState(sampleVisaTypes);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<VisaType | null>(null);

  const filtered = visaTypes.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = (id: string) => {
    setVisaTypes((prev) =>
      prev.map((v) => {
        if (v.id === id) {
          const nextVal = !v.isActive;
          toast.success(`${v.name} is now ${nextVal ? "active" : "inactive"}`);
          return { ...v, isActive: nextVal };
        }
        return v;
      })
    );
  };

  const handleSave = () => {
    if (editing) {
      toast.success(`${editing.name} updated successfully!`);
    } else {
      toast.success("New visa type added successfully!");
    }
    setShowModal(false);
  };

  const handleDelete = (id: string, name: string) => {
    setVisaTypes((prev) => prev.filter((v) => v.id !== id));
    toast.success(`${name} deleted successfully!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Visa Types</h1>
          <p className="text-sm text-muted mt-1">Manage the types of visas offered by GO VISAS.</p>
        </div>
        <Button onClick={() => { setEditing(null); setShowModal(true); }} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Visa Type
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search visa types..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {filtered.map((v) => (
          <Card key={v.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <GripVertical className="w-5 h-5 text-gray-300 cursor-grab flex-shrink-0" />
              <span className="text-2xl flex-shrink-0">{v.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-brand-navy">{v.name}</h3>
                  <Badge variant="outline" className="text-xs font-mono">{v.slug}</Badge>
                </div>
                <p className="text-sm text-muted mt-0.5">{v.description}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-muted mr-2">Order: {v.sortOrder}</span>
                <button onClick={() => toggleActive(v.id)}>
                  {v.isActive ? (
                    <ToggleRight className="w-6 h-6 text-green-500" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-300" />
                  )}
                </button>
                <button
                  onClick={() => { setEditing(v); setShowModal(true); }}
                  className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(v.id, v.name)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-navy">{editing ? "Edit Visa Type" : "Add Visa Type"}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                <Input defaultValue={editing?.name} placeholder="e.g., Tourist Visa" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Slug</label>
                <Input defaultValue={editing?.slug} placeholder="e.g., tourist-visa" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Icon (emoji)</label>
                <Input defaultValue={editing?.icon} placeholder="e.g., 🏖️" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  className="w-full h-20 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red"
                  defaultValue={editing?.description}
                  placeholder="Brief description..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort Order</label>
                <Input type="number" defaultValue={editing?.sortOrder || filtered.length + 1} />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave}>{editing ? "Save" : "Add"}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
