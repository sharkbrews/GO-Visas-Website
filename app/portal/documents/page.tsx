"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Upload, Trash2, Download, Search, CheckCircle, Clock, Eye, FolderOpen } from "lucide-react";

const documents = [
  { id: "1", name: "Passport_Scan_Sarah_Mitchell.pdf", type: "Passport", size: "2.4 MB", uploaded: "28 May 2025", status: "verified", apps: ["GOV-250528-00042", "GOV-250520-00035"] },
  { id: "2", name: "Photo_5x5_Sarah.jpg", type: "Photo", size: "320 KB", uploaded: "28 May 2025", status: "verified", apps: ["GOV-250528-00042"] },
  { id: "3", name: "Bank_Statement_May2025.pdf", type: "Financial", size: "1.8 MB", uploaded: "28 May 2025", status: "pending", apps: ["GOV-250528-00042"] },
  { id: "4", name: "Flight_Booking_NYC.pdf", type: "Travel", size: "890 KB", uploaded: "28 May 2025", status: "verified", apps: ["GOV-250528-00042"] },
  { id: "5", name: "Employment_Letter.pdf", type: "Employment", size: "450 KB", uploaded: "20 May 2025", status: "verified", apps: ["GOV-250520-00035"] },
  { id: "6", name: "IELTS_Results.pdf", type: "Academic", size: "1.2 MB", uploaded: "20 May 2025", status: "verified", apps: ["GOV-250520-00035"] },
  { id: "7", name: "UAE_Passport_Scan.pdf", type: "Passport", size: "2.1 MB", uploaded: "10 Apr 2025", status: "verified", apps: ["GOV-250410-00028"] },
];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const filtered = documents.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.type.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">My Documents</h1>
          <p className="text-sm text-muted mt-1">All documents you&apos;ve uploaded across your applications.</p>
        </div>
        <Button className="gap-2"><Upload className="w-4 h-4" />Upload New</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-brand-navy">{documents.length}</p><p className="text-xs text-muted">Total Documents</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-green-600">{documents.filter((d) => d.status === "verified").length}</p><p className="text-xs text-muted">Verified</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-amber-600">{documents.filter((d) => d.status === "pending").length}</p><p className="text-xs text-muted">Pending</p></CardContent></Card>
        <Card className="border-0 shadow-sm"><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-muted">{(documents.reduce((sum, d) => sum + parseFloat(d.size), 0)).toFixed(1)} MB</p><p className="text-xs text-muted">Total Size</p></CardContent></Card>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input placeholder="Search documents..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      {/* Document List */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left font-semibold text-muted py-3 px-4">Document</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Type</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Size</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden md:table-cell">Uploaded</th>
                <th className="text-center font-semibold text-muted py-3 px-4">Status</th>
                <th className="text-left font-semibold text-muted py-3 px-4 hidden lg:table-cell">Used In</th>
                <th className="text-right font-semibold text-muted py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-brand-red flex-shrink-0" />
                      <span className="font-medium text-brand-navy text-xs truncate max-w-[200px]">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell"><Badge variant="outline" className="text-xs">{doc.type}</Badge></td>
                  <td className="py-3 px-4 text-muted text-xs hidden lg:table-cell">{doc.size}</td>
                  <td className="py-3 px-4 text-muted text-xs hidden md:table-cell">{doc.uploaded}</td>
                  <td className="py-3 px-4 text-center">
                    {doc.status === "verified" ? (
                      <Badge variant="success" className="text-xs gap-1"><CheckCircle className="w-3 h-3" />Verified</Badge>
                    ) : (
                      <Badge variant="warning" className="text-xs gap-1"><Clock className="w-3 h-3" />Pending</Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 hidden lg:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {doc.apps.map((a) => <Badge key={a} variant="outline" className="text-[10px] font-mono">{a.slice(-5)}</Badge>)}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-gray-400 hover:text-brand-navy hover:bg-gray-100 rounded-[var(--radius-sm)] transition-colors"><Download className="w-4 h-4" /></button>
                      <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-[var(--radius-sm)] transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
