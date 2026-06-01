"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Globe,
  FileText,
  Upload,
  CreditCard,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Paperclip,
  Trash2,
  Info,
  Shield,
  Lock,
} from "lucide-react";

const steps = [
  { id: 1, label: "Select Destination", icon: Globe },
  { id: 2, label: "Fill Application", icon: FileText },
  { id: 3, label: "Upload Documents", icon: Upload },
  { id: 4, label: "Review & Pay", icon: CreditCard },
];

const destinations = [
  { name: "United States", flag: "🇺🇸", processing: "5–15 days" },
  { name: "Canada", flag: "🇨🇦", processing: "7–20 days" },
  { name: "Australia", flag: "🇦🇺", processing: "10–25 days" },
  { name: "UAE", flag: "🇦🇪", processing: "3–7 days" },
  { name: "Japan", flag: "🇯🇵", processing: "5–14 days" },
  { name: "India", flag: "🇮🇳", processing: "4–12 days" },
  { name: "Singapore", flag: "🇸🇬", processing: "3–7 days" },
  { name: "Germany", flag: "🇩🇪", processing: "10–15 days" },
];

const visaTypes = [
  { name: "Tourist Visa", icon: "🏖️", price: 149, description: "For leisure travel and holidays" },
  { name: "Business Visa", icon: "💼", price: 199, description: "For meetings and business" },
  { name: "Student Visa", icon: "🎓", price: 179, description: "For academic studies" },
];

const requiredDocs = [
  { name: "Passport Scan", desc: "Clear scan of bio page", required: true },
  { name: "Passport Photo", desc: "5x5 cm, white background", required: true },
  { name: "Bank Statement", desc: "Last 3 months", required: true },
  { name: "Travel Itinerary", desc: "Flight and hotel bookings", required: false },
  { name: "Employment Letter", desc: "Current employer", required: false },
];

export default function ApplyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDest, setSelectedDest] = useState<string | null>(null);
  const [selectedVisa, setSelectedVisa] = useState<string | null>(null);
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: "Processing payment and submitting your visa application...",
        success: () => {
          setIsSubmitting(false);
          router.push("/portal/applications");
          return "Application submitted successfully!";
        },
        error: "An error occurred. Please try again.",
      }
    );
  };

  const canProceed = () => {
    if (currentStep === 1) return selectedDest && selectedVisa;
    if (currentStep === 2) return true;
    if (currentStep === 3) {
      const requiredNames = requiredDocs.filter((d) => d.required).map((d) => d.name);
      return requiredNames.every((n) => uploadedDocs[n]);
    }
    return true;
  };

  const selectedVisaObj = visaTypes.find((v) => v.name === selectedVisa);
  const serviceFee = selectedVisaObj?.price || 0;
  const discount = promoApplied ? 15 : 0;
  const total = serviceFee - discount;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-navy">New Visa Application</h1>
        <p className="text-sm text-muted mt-1">Follow the steps below to submit your visa application.</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between">
        {steps.map((step, i) => {
          const StepIcon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                  isActive
                    ? "bg-brand-red border-brand-red text-white shadow-lg shadow-red-500/30"
                    : isCompleted
                    ? "bg-green-500 border-green-500 text-white"
                    : "bg-gray-100 border-gray-200 text-gray-400"
                }`}>
                  {isCompleted ? <CheckCircle className="w-6 h-6" /> : <StepIcon className="w-5 h-5" />}
                </div>
                <p className={`text-xs font-medium mt-2 text-center ${isActive ? "text-brand-red" : isCompleted ? "text-green-600" : "text-gray-400"}`}>
                  {step.label}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 mt-[-20px] ${currentStep > step.id ? "bg-green-500" : "bg-gray-200"}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8">
          {/* Step 1: Select Destination */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-brand-navy mb-1">Select Your Destination</h2>
                <p className="text-sm text-muted">Choose where you want to travel and the type of visa you need.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Origin Country</label>
                <select className="w-full h-11 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white">
                  <option>🇬🇧 United Kingdom</option>
                  <option>🇮🇳 India</option>
                  <option>🇵🇰 Pakistan</option>
                  <option>🇳🇬 Nigeria</option>
                  <option>🇧🇩 Bangladesh</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Destination Country</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {destinations.map((d) => (
                    <button
                      key={d.name}
                      onClick={() => setSelectedDest(d.name)}
                      className={`p-4 rounded-[var(--radius-lg)] border-2 text-center transition-all hover:shadow-sm ${
                        selectedDest === d.name
                          ? "border-brand-red bg-red-50 shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="text-3xl block mb-2">{d.flag}</span>
                      <p className="font-medium text-sm text-brand-navy">{d.name}</p>
                      <p className="text-xs text-muted">{d.processing}</p>
                    </button>
                  ))}
                </div>
              </div>
              {selectedDest && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Visa Type</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {visaTypes.map((v) => (
                      <button
                        key={v.name}
                        onClick={() => setSelectedVisa(v.name)}
                        className={`p-4 rounded-[var(--radius-lg)] border-2 text-left transition-all hover:shadow-sm ${
                          selectedVisa === v.name
                            ? "border-brand-red bg-red-50 shadow-sm"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="text-2xl">{v.icon}</span>
                        <p className="font-medium text-brand-navy mt-2">{v.name}</p>
                        <p className="text-xs text-muted">{v.description}</p>
                        <p className="text-brand-red font-bold mt-2">£{v.price}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Application Form */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-brand-navy mb-1">Application Details</h2>
                <p className="text-sm text-muted">Fill in your personal and travel information.</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-[var(--radius-lg)] p-4 text-sm text-blue-700 flex items-start gap-2">
                <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Enter all details exactly as they appear on your passport. Any discrepancies may delay your application.</span>
              </div>
              <div className="border-b border-gray-100 pb-2 pt-2">
                <h3 className="text-sm font-semibold text-brand-navy">Personal Information</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name <span className="text-brand-red">*</span></label>
                  <Input placeholder="As shown on passport" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth <span className="text-brand-red">*</span></label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nationality <span className="text-brand-red">*</span></label>
                  <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white">
                    <option>British</option>
                    <option>Indian</option>
                    <option>Pakistani</option>
                    <option>Nigerian</option>
                    <option>Bangladeshi</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Passport Number <span className="text-brand-red">*</span></label>
                  <Input placeholder="e.g., 123456789" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Passport Expiry <span className="text-brand-red">*</span></label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number <span className="text-brand-red">*</span></label>
                  <Input type="tel" placeholder="+44 7XXX XXXXXX" />
                </div>
              </div>
              <div className="border-b border-gray-100 pb-2 pt-4">
                <h3 className="text-sm font-semibold text-brand-navy">Travel Details</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Travel Date (From) <span className="text-brand-red">*</span></label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Travel Date (To) <span className="text-brand-red">*</span></label>
                  <Input type="date" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Purpose of Visit <span className="text-brand-red">*</span></label>
                <textarea className="w-full h-24 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Describe the purpose of your trip..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Have you visited this country before? <span className="text-brand-red">*</span></label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="visited" className="w-4 h-4 text-brand-red" /> <span className="text-sm">Yes</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="visited" className="w-4 h-4 text-brand-red" /> <span className="text-sm">No</span></label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-brand-navy mb-1">Upload Documents</h2>
                <p className="text-sm text-muted">Upload the required documents for your visa application.</p>
              </div>
              <div className="space-y-4">
                {requiredDocs.map((doc) => (
                  <div key={doc.name} className={`border rounded-[var(--radius-lg)] p-4 transition-all ${
                    uploadedDocs[doc.name] ? "border-green-200 bg-green-50/50" : "border-gray-200"
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium text-brand-navy text-sm">
                          {doc.name}
                          {doc.required && <span className="text-brand-red ml-1">*</span>}
                        </p>
                        <p className="text-xs text-muted">{doc.desc}</p>
                      </div>
                      {uploadedDocs[doc.name] ? (
                        <div className="flex items-center gap-2">
                          <Badge variant="success" className="text-xs gap-1">
                            <CheckCircle className="w-3 h-3" /> Uploaded
                          </Badge>
                          <button onClick={() => {
                            const next = { ...uploadedDocs };
                            delete next[doc.name];
                            setUploadedDocs(next);
                          }} className="p-1 text-gray-400 hover:text-red-500">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1 text-xs"
                          onClick={() => setUploadedDocs({ ...uploadedDocs, [doc.name]: "file.pdf" })}
                        >
                          <Upload className="w-3.5 h-3.5" /> Upload
                        </Button>
                      )}
                    </div>
                    {!uploadedDocs[doc.name] && (
                      <div
                        className="border-2 border-dashed border-gray-200 rounded-[var(--radius-md)] p-6 text-center cursor-pointer hover:border-brand-red/30 hover:bg-red-50/30 transition-all"
                        onClick={() => setUploadedDocs({ ...uploadedDocs, [doc.name]: "file.pdf" })}
                      >
                        <Paperclip className="w-5 h-5 text-gray-300 mx-auto mb-2" />
                        <p className="text-xs text-muted">Click or drag a file here</p>
                        <p className="text-xs text-gray-300 mt-1">PDF, JPG, PNG — Max 10MB</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Review & Pay */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-brand-navy mb-1">Review & Pay</h2>
                <p className="text-sm text-muted">Review your application details and complete payment.</p>
              </div>

              <div className="bg-gray-50 rounded-[var(--radius-lg)] p-6 space-y-4">
                <h3 className="font-semibold text-brand-navy text-sm">Application Summary</h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                  <div><span className="text-muted">Destination:</span></div>
                  <div className="font-medium">{selectedDest || "United States"}</div>
                  <div><span className="text-muted">Visa Type:</span></div>
                  <div className="font-medium">{selectedVisa || "Tourist Visa"}</div>
                  <div><span className="text-muted">Documents:</span></div>
                  <div className="font-medium text-green-600">{Object.keys(uploadedDocs).length} uploaded</div>
                </div>
              </div>

              {/* Promo Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Discount Code</label>
                <div className="flex gap-2">
                  <Input placeholder="Enter code..." value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="flex-1" />
                  <Button
                    variant="outline"
                    onClick={() => { if (promoCode === "WELCOME15") setPromoApplied(true); }}
                  >
                    Apply
                  </Button>
                </div>
                {promoApplied && <p className="text-xs text-green-600 mt-1">✓ Code WELCOME15 applied — £15 off!</p>}
              </div>

              {/* Price Breakdown */}
              <div className="bg-white border border-gray-200 rounded-[var(--radius-lg)] p-6">
                <h3 className="font-semibold text-brand-navy text-sm mb-4">Payment Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted">Service Fee</span><span>£{serviceFee}.00</span></div>
                  {promoApplied && <div className="flex justify-between text-green-600"><span>Discount (WELCOME15)</span><span>-£{discount}.00</span></div>}
                  <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-lg">
                    <span className="text-brand-navy">Total</span>
                    <span className="text-brand-red">£{total}.00</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-muted">
                <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Your payment is secured by Stripe. We never store your card details.</span>
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red mt-0.5" />
                <span className="text-sm text-gray-600">I confirm that all information provided is accurate and I agree to the <a href="/terms" className="text-brand-red hover:underline">Terms & Conditions</a>.</span>
              </label>

              <Button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className="w-full h-12 gap-2 text-base shadow-lg shadow-red-500/20"
              >
                <Lock className="w-5 h-5" />
                {isSubmitting ? "Processing..." : `Pay £${total}.00 & Submit Application`}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </Button>
        {currentStep < 4 ? (
          <Button
            onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
            disabled={!canProceed()}
            className="gap-2"
          >
            Next Step <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <div /> // Submit button is inside the form
        )}
      </div>
    </div>
  );
}
