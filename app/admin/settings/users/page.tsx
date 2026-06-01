"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Edit, Trash2, Shield, UserCog, Mail, X, ToggleRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const users = [
  { id: "1", name: "Admin User", email: "admin@govisas.co.uk", role: "Super Admin", status: "active", lastLogin: "30 May 2025" },
  { id: "2", name: "John Davies", email: "john@govisas.co.uk", role: "Agent", status: "active", lastLogin: "30 May 2025" },
  { id: "3", name: "Jane Smith", email: "jane@govisas.co.uk", role: "Agent", status: "active", lastLogin: "29 May 2025" },
  { id: "4", name: "Lisa Wong", email: "lisa@govisas.co.uk", role: "Finance", status: "active", lastLogin: "28 May 2025" },
  { id: "5", name: "Tom Brown", email: "tom@govisas.co.uk", role: "Agent", status: "inactive", lastLogin: "15 Apr 2025" },
];

const roleColors: Record<string, string> = { "Super Admin": "bg-red-100 text-red-700", Agent: "bg-blue-100 text-blue-700", Finance: "bg-green-100 text-green-700" };

export default function AdminUsersPage() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Admin Users & Roles</h1><p className="text-sm text-muted mt-1">Manage admin team members and their permissions.</p></div>
        <Button onClick={() => setShowModal(true)} className="gap-2"><Plus className="w-4 h-4" />Invite User</Button>
      </div>
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left font-semibold text-muted py-3 px-4">User</th>
              <th className="text-left font-semibold text-muted py-3 px-4">Role</th>
              <th className="text-center font-semibold text-muted py-3 px-4">Status</th>
              <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Last Login</th>
              <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
            </tr></thead>
            <tbody>{users.map((u) => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-navy flex items-center justify-center text-white text-sm font-bold">{u.name.split(" ").map((n) => n[0]).join("")}</div>
                    <div><p className="font-medium text-brand-navy">{u.name}</p><p className="text-xs text-muted">{u.email}</p></div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[u.role] || "bg-gray-100 text-gray-600"}`}><Shield className="w-3 h-3" />{u.role}</span></td>
                <td className="py-3 px-4 text-center">{u.status === "active" ? <Badge variant="success" className="text-xs">Active</Badge> : <Badge variant="outline" className="text-xs">Inactive</Badge>}</td>
                <td className="py-3 px-4 text-xs text-muted hidden md:table-cell">{u.lastLogin}</td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => toast.info("User editing is disabled in mock database mode.")} className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)]"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => toast.success(`${u.name} deleted successfully!`)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)]"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between"><h2 className="text-lg font-bold text-brand-navy">Invite Admin User</h2><button onClick={() => setShowModal(false)} className="text-gray-400"><X className="w-5 h-5" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label><Input placeholder="John Smith" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label><Input type="email" placeholder="john@govisas.co.uk" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option>Agent</option><option>Finance</option><option>Super Admin</option></select></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={() => { toast.success("Invitation sent successfully!"); setShowModal(false); }}>
                Send Invite
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
