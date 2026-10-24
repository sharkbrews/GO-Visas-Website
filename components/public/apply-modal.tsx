"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Plane,
  Globe,
  Clock,
  Briefcase,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountryFlag } from "@/components/ui/country-flag";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const originCountries = [
  { id: "1", name: "United Kingdom", flag: "🇬🇧" },
  { id: "2", name: "India", flag: "🇮🇳" },
  { id: "3", name: "Pakistan", flag: "🇵🇰" },
  { id: "4", name: "Nigeria", flag: "🇳🇬" },
  { id: "5", name: "Bangladesh", flag: "🇧🇩" },
];

const destinationCountries: Record<string, { id: string; name: string; flag: string }[]> = {
  "1": [
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d5", name: "Japan", flag: "🇯🇵" },
    { id: "d6", name: "India", flag: "🇮🇳" },
  ],
  "2": [
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
  "3": [
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
  "4": [
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
  ],
  "5": [
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
  ],
};

const visaServices = [
  "Tourist Visa",
  "Business Visa",
  "Student Visa",
  "Passport Services",
  "OCI Services",
  "Counsellor Services",
  "Family Visit Visa",
  "Medical Visa",
  "Transit Visa",
];

export function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const router = useRouter();

  const [origin, setOrigin] = useState("1"); // Default UK
  const [destination, setDestination] = useState("d7"); // Default France (top client site)
  const [visaType, setVisaType] = useState("Tourist Visa");
  const [speed, setSpeed] = useState<"standard" | "express">("standard");

  const [originOpen, setOriginOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setOriginOpen(false);
        setDestOpen(false);
        setServiceOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const availableDestinations = destinationCountries[origin] || [];
  const selectedOrigin = originCountries.find((c) => c.id === origin) || originCountries[0];
  const selectedDest = availableDestinations.find((c) => c.id === destination) || availableDestinations[0];

  const handleOriginChange = (id: string) => {
    setOrigin(id);
    setOriginOpen(false);
    const newDests = destinationCountries[id] || [];
    setDestination(newDests.length > 0 ? newDests[0].id : "");
  };

  const handleDestChange = (id: string) => {
    setDestination(id);
    setDestOpen(false);
  };

  const handleServiceChange = (service: string) => {
    setVisaType(service);
    setServiceOpen(false);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrigin || !selectedDest || !visaType) return;

    onClose();
    const targetUrl = `/portal/apply?from=${encodeURIComponent(selectedOrigin.name)}&to=${encodeURIComponent(selectedDest.name)}&type=${encodeURIComponent(visaType)}&speed=${speed}`;
    router.push(targetUrl);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        ref={modalRef}
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-visible z-10 my-auto text-left flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy-light text-white p-6 sm:p-7 shrink-0 rounded-t-3xl overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-full bg-gradient-to-l from-brand-red/20 to-transparent pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close form"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-brand-red text-white shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Apply Now
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Start Your Visa Application
          </h2>
          <p className="text-white/80 text-xs sm:text-sm mt-1">
            Select your nationality, destination, and service to continue.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleApply} className="p-6 sm:p-7 space-y-4">
          {/* 1. My Nationality */}
          <div className="relative z-30">
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-brand-red" />
              My Nationality
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOriginOpen(!originOpen);
                  setDestOpen(false);
                  setServiceOpen(false);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 hover:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <CountryFlag flag={selectedOrigin.flag} name={selectedOrigin.name} className="w-5 h-3.5" />
                  <span className="text-gray-900 font-bold">{selectedOrigin.name}</span>
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
              </button>

              {originOpen && (
                <div className="absolute left-0 right-0 z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-2xl max-h-56 overflow-y-auto py-1 ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-150">
                  {originCountries.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleOriginChange(c.id)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors flex items-center gap-2.5 cursor-pointer ${
                        c.id === origin ? "bg-red-50 text-brand-red" : "text-gray-800"
                      }`}
                    >
                      <CountryFlag flag={c.flag} name={c.name} className="w-5 h-3.5" />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 2. Destination */}
          <div className="relative z-20">
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-brand-red" />
              Destination
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDestOpen(!destOpen);
                  setOriginOpen(false);
                  setServiceOpen(false);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 hover:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2.5 truncate">
                  {selectedDest ? (
                    <>
                      <CountryFlag flag={selectedDest.flag} name={selectedDest.name} className="w-5 h-3.5" />
                      <span className="text-gray-900 font-bold">{selectedDest.name}</span>
                    </>
                  ) : (
                    <span className="text-gray-400">Select destination</span>
                  )}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
              </button>

              {destOpen && (
                <div className="absolute left-0 right-0 z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-2xl max-h-56 overflow-y-auto py-1 ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-150">
                  {availableDestinations.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleDestChange(c.id)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors flex items-center gap-2.5 cursor-pointer ${
                        c.id === destination ? "bg-red-50 text-brand-red" : "text-gray-800"
                      }`}
                    >
                      <CountryFlag flag={c.flag} name={c.name} className="w-5 h-3.5" />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Service Required */}
          <div className="relative z-10">
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-brand-red" />
              Service Required
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setServiceOpen(!serviceOpen);
                  setOriginOpen(false);
                  setDestOpen(false);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 hover:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all flex items-center justify-between cursor-pointer"
              >
                <span className="text-gray-900 font-bold">{visaType}</span>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
              </button>

              {serviceOpen && (
                <div className="absolute left-0 right-0 z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-2xl max-h-56 overflow-y-auto py-1 ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-150">
                  {visaServices.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => handleServiceChange(v)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold hover:bg-red-50 hover:text-brand-red transition-colors block cursor-pointer ${
                        v === visaType ? "bg-red-50 text-brand-red" : "text-gray-800"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 4. Processing Speed */}
          <div>
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-red" />
              Processing Speed
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSpeed("standard")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                  speed === "standard"
                    ? "border-brand-navy bg-blue-50/70 text-brand-navy ring-1 ring-brand-navy shadow-sm"
                    : "border-gray-200 text-gray-600 bg-gray-50 hover:border-gray-300"
                }`}
              >
                Standard (Regular)
              </button>
              <button
                type="button"
                onClick={() => setSpeed("express")}
                className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  speed === "express"
                    ? "border-brand-red bg-red-50 text-brand-red ring-1 ring-brand-red shadow-sm"
                    : "border-gray-200 text-gray-600 bg-gray-50 hover:border-gray-300"
                }`}
              >
                ⚡ Express Fast
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={!origin || !destination || !visaType}
              className="w-full h-12 bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm shadow-lg shadow-red-500/25 rounded-xl gap-2 transition-all duration-300 cursor-pointer"
            >
              <Plane className="w-4 h-4" />
              Check Requirements & Apply
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
