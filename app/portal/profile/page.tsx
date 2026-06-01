"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, MapPin, Shield, Camera, Save } from "lucide-react";
import { toast } from "sonner";

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-brand-navy">My Profile</h1>

      {/* Avatar */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-brand-navy flex items-center justify-center text-white text-2xl font-bold">SM</div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-brand-red text-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-red-dark transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-navy">Sarah Mitchell</h2>
              <p className="text-sm text-muted">Customer since January 2025</p>
              <Badge variant="success" className="mt-2 text-xs">
                <Shield className="w-3 h-3 mr-1" />Email Verified
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal */}
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy">Personal Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
              <Input defaultValue="Sarah" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
              <Input defaultValue="Mitchell" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input defaultValue="sarah@email.com" className="pl-10" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input defaultValue="+44 7700 000000" className="pl-10" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth</label>
              <Input type="date" defaultValue="1990-03-15" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nationality</label>
              <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white" defaultValue="British">
                <option>British</option><option>Indian</option><option>Pakistani</option><option>Nigerian</option><option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <textarea className="w-full h-20 pl-10 pr-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red" defaultValue="123 Example Street, London, SW1A 1AA" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Personal information updated successfully!")} className="gap-2">
              <Save className="w-4 h-4" />Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Passport */}
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy">Passport Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Passport Number</label>
              <Input defaultValue="123456789" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Passport Expiry</label>
              <Input type="date" defaultValue="2030-06-15" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Passport details updated successfully!")} className="gap-2">
              <Save className="w-4 h-4" />Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy">Security</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
              <Input type="password" placeholder="Min 8 characters" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
              <Input type="password" placeholder="Re-enter password" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Password updated successfully!")} variant="outline" className="gap-2">
              Update Password
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
