"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Edit, Eye, Image, Type, FileText, Newspaper, ToggleRight, Save } from "lucide-react";

const sections = [
  { id: "hero", name: "Hero Section", active: true, description: "Main banner with headline, subtext, and CTA buttons" },
  { id: "destinations", name: "Featured Destinations", active: true, description: "Grid of featured destination countries" },
  { id: "services", name: "Our Services", active: true, description: "Service offering cards with icons" },
  { id: "how-it-works", name: "How It Works", active: true, description: "Step-by-step process timeline" },
  { id: "stats", name: "Statistics Counter", active: true, description: "Animated number counters" },
  { id: "testimonials", name: "Testimonials", active: true, description: "Customer review carousel" },
  { id: "trust", name: "Why Choose Us", active: true, description: "Trust badges and USPs" },
  { id: "newsletter", name: "Newsletter Signup", active: true, description: "Email capture form" },
];

export default function CMSPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-brand-navy">Landing Page CMS</h1><p className="text-sm text-muted mt-1">Manage sections, content, and images on the public landing page.</p></div>
        <div className="flex gap-2">
          <Button onClick={() => toast.info("Opening site preview...")} variant="outline" className="gap-2"><Eye className="w-4 h-4" />Preview Site</Button>
          <Button onClick={() => toast.success("CMS changes published successfully!")} className="gap-2"><Save className="w-4 h-4" />Publish Changes</Button>
        </div>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base text-brand-navy flex items-center gap-2"><Newspaper className="w-5 h-5" />Page Sections</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {sections.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-[var(--radius-lg)] hover:border-gray-200 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-navy/5 flex items-center justify-center"><FileText className="w-5 h-5 text-brand-navy" /></div>
                <div>
                  <div className="flex items-center gap-2"><h3 className="font-medium text-brand-navy">{s.name}</h3><Badge variant="success" className="text-[10px]">Active</Badge></div>
                  <p className="text-xs text-muted">{s.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ToggleRight className="w-6 h-6 text-green-500" />
                <Button onClick={() => toast.info(`Editing content for "${s.name}"`)} variant="outline" size="sm" className="gap-1 text-xs"><Edit className="w-3.5 h-3.5" />Edit</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle className="text-base text-brand-navy">SEO Settings</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Page Title</label><Input defaultValue="GO VISAS — UK's Trusted Visa Agency" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Meta Description</label><textarea className="w-full h-20 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none" defaultValue="Apply for your visa online with GO VISAS. 50+ countries, 98% approval rate, fast processing. Start your application today." /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">OG Image URL</label><Input placeholder="https://..." /></div>
            <Button onClick={() => toast.success("SEO settings saved successfully!")} size="sm">Save SEO Settings</Button>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle className="text-base text-brand-navy">Quick Stats</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Countries Covered</label><Input type="number" defaultValue="50" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Approval Rate (%)</label><Input type="number" defaultValue="98" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Happy Customers</label><Input type="number" defaultValue="10000" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Years Experience</label><Input type="number" defaultValue="12" /></div>
            </div>
            <Button onClick={() => toast.success("Quick stats updated successfully!")} size="sm">Update Stats</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
