"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Edit, Trash2, X, Tags, Users, Hash } from "lucide-react";

const tags = [
  { id: "1", name: "VIP", color: "#EAB308", customerCount: 12, description: "High-value returning customers" },
  { id: "2", name: "Returning", color: "#3B82F6", customerCount: 28, description: "Customers with 2+ applications" },
  { id: "3", name: "Student", color: "#8B5CF6", customerCount: 15, description: "Student visa applicants" },
  { id: "4", name: "Business", color: "#10B981", customerCount: 8, description: "Business visa applicants" },
  { id: "5", name: "Priority", color: "#EF4444", customerCount: 5, description: "Expedited processing requests" },
  { id: "6", name: "First-Timer", color: "#6366F1", customerCount: 34, description: "First-time visa applicants" },
];

export default function TagsPage() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Tags & Segments</h1><p className="text-sm text-muted mt-1">Create tags to segment and organise your customers.</p></div>
        <Button onClick={() => setShowModal(true)} className="gap-2"><Plus className="w-4 h-4" />Create Tag</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tags.map((t) => (
          <Card key={t.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ background: t.color }} />
                  <h3 className="font-semibold text-brand-navy">{t.name}</h3>
                </div>
                <div className="flex gap-1">
                  <button className="p-1 text-gray-400 hover:text-brand-navy"><Edit className="w-3.5 h-3.5" /></button>
                  <button className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <p className="text-sm text-muted mb-3">{t.description}</p>
              <div className="flex items-center gap-1 text-xs text-muted"><Users className="w-3 h-3" />{t.customerCount} customers</div>
            </CardContent>
          </Card>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between"><h2 className="text-lg font-bold text-brand-navy">Create Tag</h2><button onClick={() => setShowModal(false)} className="text-gray-400"><X className="w-5 h-5" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Tag Name</label><Input placeholder="e.g., VIP" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Color</label><Input type="color" defaultValue="#3B82F6" className="h-10" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label><Input placeholder="Brief description..." /></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button onClick={() => setShowModal(false)}>Create</Button></div>
          </div>
        </div>
      )}
    </div>
  );
}
