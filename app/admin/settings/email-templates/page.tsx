"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye, Mail, MailOpen, Plus, FileText } from "lucide-react";
import { toast } from "sonner";

const templates = [
  { id: "1", name: "Application Submitted", trigger: "When application is submitted", subject: "Your visa application has been submitted — {{ref}}", active: true },
  { id: "2", name: "Application Approved", trigger: "When application is approved", subject: "Great news! Your visa has been approved — {{ref}}", active: true },
  { id: "3", name: "Application Rejected", trigger: "When application is rejected", subject: "Update on your visa application — {{ref}}", active: true },
  { id: "4", name: "Documents Required", trigger: "When admin requests documents", subject: "Action needed: Additional documents required — {{ref}}", active: true },
  { id: "5", name: "Payment Received", trigger: "When payment is confirmed", subject: "Payment received — Invoice {{invoice_id}}", active: true },
  { id: "6", name: "Status Update", trigger: "When status changes", subject: "Status update on your application — {{ref}}", active: true },
  { id: "7", name: "Welcome Email", trigger: "When customer registers", subject: "Welcome to GO VISAS, {{first_name}}!", active: true },
  { id: "8", name: "Password Reset", trigger: "When password reset requested", subject: "Reset your GO VISAS password", active: true },
];

export default function EmailTemplatesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Email Templates</h1><p className="text-sm text-muted mt-1">Manage transactional email templates sent to customers.</p></div>
        <Button onClick={() => toast.info("New template builder is coming soon!")} className="gap-2"><Plus className="w-4 h-4" />New Template</Button>
      </div>
      <div className="space-y-3">
        {templates.map((t) => (
          <Card key={t.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0"><MailOpen className="w-5 h-5 text-brand-navy" /></div>
                <div>
                  <div className="flex items-center gap-2"><h3 className="font-medium text-brand-navy text-sm">{t.name}</h3><Badge variant="success" className="text-[10px]">Active</Badge></div>
                  <p className="text-xs text-muted mt-0.5">{t.trigger}</p>
                  <p className="text-xs text-gray-500 mt-1 font-mono">{t.subject}</p>
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <Button onClick={() => toast.info(`Opening preview for "${t.name}"`)} variant="ghost" size="sm" className="text-xs gap-1"><Eye className="w-3.5 h-3.5" />Preview</Button>
                <Button onClick={() => toast.info(`Editing template: "${t.name}"`)} variant="outline" size="sm" className="text-xs gap-1"><Edit className="w-3.5 h-3.5" />Edit</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
