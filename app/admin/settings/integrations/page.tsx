"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plug, CreditCard, Mail, MessageCircle, BarChart3, CloudCog, Save, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const integrations = [
  { name: "Stripe", icon: CreditCard, description: "Payment processing for visa application fees", status: "connected", color: "bg-purple-50 text-purple-600" },
  { name: "SendGrid", icon: Mail, description: "Transactional and marketing email delivery", status: "connected", color: "bg-blue-50 text-blue-600" },
  { name: "WhatsApp Business", icon: MessageCircle, description: "Customer communication via WhatsApp", status: "connected", color: "bg-green-50 text-green-600" },
  { name: "Google Analytics", icon: BarChart3, description: "Website analytics and conversion tracking", status: "connected", color: "bg-amber-50 text-amber-600" },
  { name: "AWS S3", icon: CloudCog, description: "Document storage and file management", status: "not_connected", color: "bg-gray-50 text-gray-600" },
];

export default function IntegrationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div><h1 className="text-2xl font-bold text-brand-navy">Integrations</h1><p className="text-sm text-muted mt-1">Connect third-party services to your GO VISAS platform.</p></div>
      <div className="space-y-4">
        {integrations.map((int) => {
          const Icon = int.icon;
          const connected = int.status === "connected";
          return (
            <Card key={int.name} className="border-0 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${int.color}`}><Icon className="w-6 h-6" /></div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-brand-navy">{int.name}</h3>
                        {connected ? (
                          <Badge variant="success" className="text-xs gap-1"><CheckCircle className="w-3 h-3" />Connected</Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs gap-1"><AlertCircle className="w-3 h-3" />Not Connected</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted">{int.description}</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => toast.info(`${connected ? "Configuring" : "Connecting to"} ${int.name} API...`)}
                    variant={connected ? "outline" : "default"} 
                    size="sm"
                  >
                    {connected ? "Configure" : "Connect"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
