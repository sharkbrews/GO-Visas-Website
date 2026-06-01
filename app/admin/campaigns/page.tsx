"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Mail, Send, Eye, Edit, Trash2, Clock, CheckCircle, Users, BarChart3, X } from "lucide-react";

const campaigns = [
  { id: "1", name: "Summer Travel Deals 2025", subject: "☀️ Summer is here! Get 10% off your next visa", status: "sent", sentAt: "25 May 2025", recipients: 1234, opens: 456, clicks: 89 },
  { id: "2", name: "Student Visa Season", subject: "🎓 Student visa applications now open for 2025", status: "sent", sentAt: "20 May 2025", recipients: 567, opens: 234, clicks: 45 },
  { id: "3", name: "UAE Fast Track Promo", subject: "⚡ Get your UAE visa in just 2 days!", status: "scheduled", sentAt: "1 Jun 2025", recipients: 890, opens: 0, clicks: 0 },
  { id: "4", name: "Monthly Newsletter — June", subject: "📬 GO VISAS Newsletter: What's new in June", status: "draft", sentAt: null, recipients: 0, opens: 0, clicks: 0 },
];

const statusConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  sent: { icon: CheckCircle, color: "bg-green-100 text-green-700", label: "Sent" },
  scheduled: { icon: Clock, color: "bg-blue-100 text-blue-700", label: "Scheduled" },
  draft: { icon: Edit, color: "bg-gray-100 text-gray-600", label: "Draft" },
};

export default function CampaignsPage() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Email Campaigns</h1><p className="text-sm text-muted mt-1">Create and manage email marketing campaigns.</p></div>
        <Button onClick={() => setShowModal(true)} className="gap-2"><Plus className="w-4 h-4" />Create Campaign</Button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-brand-navy">{campaigns.length}</p><p className="text-xs text-muted">Total Campaigns</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-green-600">{campaigns.reduce((s, c) => s + c.recipients, 0)}</p><p className="text-xs text-muted">Emails Sent</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-blue-600">38%</p><p className="text-xs text-muted">Avg Open Rate</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-purple-600">7.4%</p><p className="text-xs text-muted">Avg Click Rate</p></CardContent></Card>
      </div>
      <div className="space-y-4">
        {campaigns.map((c) => {
          const config = statusConfig[c.status];
          const Icon = config.icon;
          return (
            <Card key={c.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-brand-navy" /></div>
                    <div>
                      <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-brand-navy">{c.name}</h3><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}><Icon className="w-3 h-3" />{config.label}</span></div>
                      <p className="text-sm text-muted">{c.subject}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                        {c.sentAt && <span><Clock className="w-3 h-3 inline mr-1" />{c.sentAt}</span>}
                        {c.recipients > 0 && <span><Users className="w-3 h-3 inline mr-1" />{c.recipients} recipients</span>}
                        {c.opens > 0 && <span><Eye className="w-3 h-3 inline mr-1" />{c.opens} opens ({Math.round((c.opens / c.recipients) * 100)}%)</span>}
                        {c.clicks > 0 && <span><BarChart3 className="w-3 h-3 inline mr-1" />{c.clicks} clicks</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {c.status === "draft" && <Button onClick={() => toast.success(`Campaign "${c.name}" sent to queue!`)} size="sm" className="gap-1 text-xs"><Send className="w-3.5 h-3.5" />Send</Button>}
                    <Button onClick={() => toast.info(`Opening editor for "${c.name}"`)} variant="outline" size="sm" className="gap-1 text-xs"><Edit className="w-3.5 h-3.5" />Edit</Button>
                    <Button onClick={() => toast.success(`Campaign "${c.name}" deleted successfully!`)} variant="ghost" size="sm" className="text-red-500 text-xs"><Trash2 className="w-3.5 h-3.5" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between"><h2 className="text-lg font-bold text-brand-navy">Create Campaign</h2><button onClick={() => setShowModal(false)} className="text-gray-400"><X className="w-5 h-5" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Campaign Name</label><Input placeholder="e.g., Summer Promo 2025" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Subject Line</label><Input placeholder="e.g., ☀️ Summer deals are here!" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Recipients</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option>All Customers</option><option>VIP Only</option><option>Students Only</option><option>New Customers (Last 30 Days)</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Schedule</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option>Send Now</option><option>Schedule for Later</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Email Body</label><textarea className="w-full h-32 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Write your email content... (Rich text editor will be added)" /></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => { toast.success("Campaign draft saved successfully!"); setShowModal(false); }}>Save Draft</Button>
              <Button onClick={() => { toast.success("Campaign created and queued for delivery!"); setShowModal(false); }}>Create & Send</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
