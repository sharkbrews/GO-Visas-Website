"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Building2, Globe, Mail, Phone, Save, Shield, CreditCard, Palette } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-brand-navy">General Settings</h1>
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy flex items-center gap-2"><Building2 className="w-5 h-5" />Company Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name</label><Input defaultValue="GO VISAS" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Registration No.</label><Input defaultValue="IAA-12345" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label><Input defaultValue="info@govisas.co.uk" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label><Input defaultValue="+44 20 1234 5678" /></div>
            <div className="sm:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label><Input defaultValue="123 Visa Street, London, United Kingdom" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Website URL</label><Input defaultValue="https://govisas.co.uk" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">WhatsApp Number</label><Input defaultValue="+442012345678" /></div>
          </div>
          <Button onClick={() => toast.success("Company information updated successfully!")} className="gap-2"><Save className="w-4 h-4" />Save Changes</Button>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy flex items-center gap-2"><CreditCard className="w-5 h-5" />Payment Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Currency</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option>GBP (£)</option><option>USD ($)</option><option>EUR (€)</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Stripe Mode</label><select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"><option>Test Mode</option><option>Live Mode</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Stripe Public Key</label><Input defaultValue="pk_test_..." type="password" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Stripe Secret Key</label><Input defaultValue="sk_test_..." type="password" /></div>
          </div>
          <Button onClick={() => toast.success("Payment settings updated successfully!")} className="gap-2"><Save className="w-4 h-4" />Save Payment Settings</Button>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy flex items-center gap-2"><Palette className="w-5 h-5" />Branding</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Primary Color</label><Input type="color" defaultValue="#C8102E" className="h-10" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Secondary Color</label><Input type="color" defaultValue="#002868" className="h-10" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Logo</label><div className="flex items-center gap-4"><img src="/logo.svg" alt="Logo" className="h-10" /><Button variant="outline" size="sm">Change Logo</Button></div></div>
          <Button onClick={() => toast.success("Branding settings updated successfully!")} className="gap-2"><Save className="w-4 h-4" />Save Branding</Button>
        </CardContent>
      </Card>
    </div>
  );
}
