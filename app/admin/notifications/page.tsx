"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCheck, Clock, User, FileText, CreditCard, AlertCircle, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const notifications = [
  { id: "1", title: "New Application Submitted", message: "Sarah Mitchell submitted a US Tourist Visa application (GOV-250530-00045)", time: "10 min ago", type: "application", read: false },
  { id: "2", title: "Payment Received", message: "£149.00 payment received from Sarah Mitchell for INV-2025-042", time: "12 min ago", type: "payment", read: false },
  { id: "3", title: "Document Upload", message: "James Okonkwo uploaded 3 documents for GOV-250529-00044", time: "1 hour ago", type: "document", read: false },
  { id: "4", title: "Application Approved", message: "Emma Thompson's Japan Tourist Visa has been approved", time: "3 hours ago", type: "application", read: true },
  { id: "5", title: "New Customer Registration", message: "Fatima Hassan has registered a new account", time: "5 hours ago", type: "customer", read: true },
  { id: "6", title: "Campaign Sent", message: "Summer Travel Deals 2025 campaign sent to 1,234 recipients", time: "1 day ago", type: "campaign", read: true },
  { id: "7", title: "Overdue Invoice", message: "Invoice INV-2025-037 for Priya Sharma is now overdue", time: "2 days ago", type: "alert", read: true },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string }> = {
  application: { icon: FileText, color: "bg-blue-100 text-blue-600" },
  payment: { icon: CreditCard, color: "bg-green-100 text-green-600" },
  document: { icon: FileText, color: "bg-purple-100 text-purple-600" },
  customer: { icon: User, color: "bg-indigo-100 text-indigo-600" },
  campaign: { icon: Mail, color: "bg-amber-100 text-amber-600" },
  alert: { icon: AlertCircle, color: "bg-red-100 text-red-600" },
};

export default function AdminNotificationsPage() {
  const [items, setItems] = useState(notifications);
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-brand-navy">Notifications</h1><p className="text-sm text-muted mt-1">{unread} unread</p></div>
        {unread > 0 && <Button variant="outline" size="sm" className="gap-1 text-xs" onClick={() => { setItems((p) => p.map((n) => ({ ...n, read: true }))); toast.success("All notifications marked as read!"); }}><CheckCheck className="w-4 h-4" />Mark all read</Button>}
      </div>
      <div className="space-y-3">
        {items.map((n) => {
          const config = typeConfig[n.type];
          const Icon = config.icon;
          return (
            <Card key={n.id} className={`border-0 shadow-sm ${!n.read ? "border-l-4 border-l-brand-red" : ""}`}>
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.color}`}><Icon className="w-5 h-5" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm ${!n.read ? "font-semibold text-brand-navy" : "text-gray-700"}`}>{n.title}</p>
                    <span className="text-xs text-muted whitespace-nowrap flex-shrink-0">{n.time}</span>
                  </div>
                  <p className="text-sm text-muted mt-0.5">{n.message}</p>
                </div>
                {!n.read && <div className="w-2.5 h-2.5 rounded-full bg-brand-red flex-shrink-0 mt-1.5" />}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
