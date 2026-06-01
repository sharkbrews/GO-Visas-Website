"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, User, Clock, Filter, LayoutGrid, List } from "lucide-react";
import Link from "next/link";

const columns = [
  { key: "SUBMITTED", label: "Submitted", color: "border-blue-400", bgColor: "bg-blue-50" },
  { key: "DOCUMENTS_PENDING", label: "Docs Pending", color: "border-amber-400", bgColor: "bg-amber-50" },
  { key: "UNDER_REVIEW", label: "Under Review", color: "border-purple-400", bgColor: "bg-purple-50" },
  { key: "AWAITING_EMBASSY", label: "At Embassy", color: "border-indigo-400", bgColor: "bg-indigo-50" },
  { key: "APPROVED", label: "Approved", color: "border-green-400", bgColor: "bg-green-50" },
];

const kanbanCards = [
  { ref: "GOV-250530-00045", name: "Sarah M.", dest: "🇺🇸 USA", type: "Tourist", agent: "John D.", status: "SUBMITTED", date: "30 May", priority: "normal" },
  { ref: "GOV-250529-00044", name: "James O.", dest: "🇨🇦 Canada", type: "Student", agent: "Jane S.", status: "SUBMITTED", date: "29 May", priority: "high" },
  { ref: "GOV-250528-00043", name: "Mohammed A.", dest: "🇦🇪 UAE", type: "Tourist", agent: "—", status: "DOCUMENTS_PENDING", date: "28 May", priority: "high" },
  { ref: "GOV-250527-00042", name: "Fatima H.", dest: "🇬🇧 UK", type: "Tourist", agent: "Jane S.", status: "DOCUMENTS_PENDING", date: "27 May", priority: "normal" },
  { ref: "GOV-250526-00041", name: "David C.", dest: "🇺🇸 USA", type: "Business", agent: "John D.", status: "UNDER_REVIEW", date: "26 May", priority: "normal" },
  { ref: "GOV-250525-00040", name: "Priya S.", dest: "🇦🇺 Australia", type: "Business", agent: "John D.", status: "UNDER_REVIEW", date: "25 May", priority: "normal" },
  { ref: "GOV-250524-00039", name: "Emma T.", dest: "🇯🇵 Japan", type: "Tourist", agent: "Jane S.", status: "AWAITING_EMBASSY", date: "24 May", priority: "normal" },
  { ref: "GOV-250520-00038", name: "Robert W.", dest: "🇨🇦 Canada", type: "Tourist", agent: "Jane S.", status: "APPROVED", date: "20 May", priority: "normal" },
  { ref: "GOV-250518-00037", name: "Amira P.", dest: "🇺🇸 USA", type: "Tourist", agent: "John D.", status: "APPROVED", date: "18 May", priority: "normal" },
];

const priorityColors: Record<string, string> = { high: "bg-red-500", normal: "bg-green-500" };

export default function KanbanBoardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Application Board</h1>
          <p className="text-sm text-muted mt-1">Drag applications across stages to update their status.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/applications">
            <Button variant="outline" size="sm" className="gap-1"><List className="w-4 h-4" />List View</Button>
          </Link>
          <Button variant="outline" size="sm" className="gap-1"><Filter className="w-4 h-4" />Filter</Button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const cards = kanbanCards.filter((c) => c.status === col.key);
          return (
            <div key={col.key} className="flex-shrink-0 w-72">
              <div className={`border-t-4 ${col.color} rounded-t-lg`}>
                <div className={`p-3 ${col.bgColor} rounded-t-lg flex items-center justify-between`}>
                  <h3 className="font-semibold text-sm text-brand-navy">{col.label}</h3>
                  <Badge variant="outline" className="text-xs">{cards.length}</Badge>
                </div>
              </div>
              <div className="space-y-3 p-2 bg-gray-50/50 min-h-[400px] rounded-b-lg">
                {cards.map((card) => (
                  <Card key={card.ref} className="border-0 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] text-muted">{card.ref}</span>
                        <div className={`w-2 h-2 rounded-full ${priorityColors[card.priority]}`} title={card.priority} />
                      </div>
                      <p className="font-medium text-sm text-brand-navy">{card.name}</p>
                      <p className="text-xs text-muted">{card.dest} · {card.type}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 text-xs text-muted">
                          <User className="w-3 h-3" />{card.agent}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted">
                          <Clock className="w-3 h-3" />{card.date}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
