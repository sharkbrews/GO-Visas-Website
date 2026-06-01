"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Check, CheckCheck, Clock, FileText, CreditCard, AlertCircle } from "lucide-react";

const notifications = [
  { id: "1", title: "Application Under Review", message: "Your US Tourist Visa application (GOV-250528-00042) is now being reviewed by our team.", time: "2 hours ago", type: "status", read: false },
  { id: "2", title: "Documents Required", message: "Please upload an additional bank statement for your Canada Student Visa application.", time: "1 day ago", type: "action", read: false },
  { id: "3", title: "Payment Confirmed", message: "Payment of £149.00 received for US Tourist Visa application. Invoice #INV-2025-042 generated.", time: "3 days ago", type: "payment", read: true },
  { id: "4", title: "Application Approved!", message: "Great news! Your UAE Tourist Visa application (GOV-250410-00028) has been approved.", time: "1 week ago", type: "status", read: true },
  { id: "5", title: "Welcome to GO VISAS", message: "Your account has been created successfully. Start your first visa application today!", time: "2 weeks ago", type: "info", read: true },
  { id: "6", title: "Payment Confirmed", message: "Payment of £89.00 received for UAE Tourist Visa application.", time: "3 weeks ago", type: "payment", read: true },
];

const typeIcons: Record<string, React.ElementType> = {
  status: Clock,
  action: AlertCircle,
  payment: CreditCard,
  info: Bell,
};

const typeColors: Record<string, string> = {
  status: "bg-purple-100 text-purple-600",
  action: "bg-amber-100 text-amber-600",
  payment: "bg-green-100 text-green-600",
  info: "bg-blue-100 text-blue-600",
};

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications);

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Notifications</h1>
          <p className="text-sm text-muted mt-1">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" className="gap-1 text-xs" onClick={markAllRead}>
            <CheckCheck className="w-4 h-4" />
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {items.map((n) => {
          const Icon = typeIcons[n.type];
          return (
            <Card key={n.id} className={`border-0 shadow-sm transition-all ${!n.read ? "border-l-4 border-l-brand-red bg-red-50/30" : ""}`}>
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColors[n.type]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm leading-snug ${!n.read ? "font-semibold text-brand-navy" : "text-gray-700"}`}>{n.title}</p>
                    <span className="text-xs text-muted whitespace-nowrap flex-shrink-0">{n.time}</span>
                  </div>
                  <p className="text-sm text-muted mt-1">{n.message}</p>
                  {n.type === "action" && !n.read && (
                    <Button size="sm" className="mt-3 text-xs gap-1">
                      <FileText className="w-3.5 h-3.5" /> Upload Documents
                    </Button>
                  )}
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
