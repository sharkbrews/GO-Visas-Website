"use client";

import { useState } from "react";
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
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d5", name: "Japan", flag: "🇯🇵" },
    { id: "d6", name: "India", flag: "🇮🇳" },
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
  ],
  "2": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d3", name: "Australia", flag: "🇦🇺" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
  ],
  "3": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
  ],
  "4": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d2", name: "Canada", flag: "🇨🇦" },
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
  ],
  "5": [
    { id: "d1", name: "United States", flag: "🇺🇸" },
    { id: "d4", name: "UAE", flag: "🇦🇪" },
    { id: "d7", name: "France", flag: "🇫🇷" },
    { id: "d8", name: "Switzerland", flag: "🇨🇭" },
    { id: "d9", name: "Netherlands", flag: "🇳🇱" },
  ],
};

const visaServices = ["Tourist Visa", "Business Visa", "Student Visa"];

export function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const router = useRouter();

  const [origin, setOrigin] = useState("1"); // Default UK
  const [destination, setDestination] = useState("d1"); // Default US
  const [visaType, setVisaType] = useState("Tourist Visa");
  const [speed, setSpeed] = useState<"standard" | "express">("standard");

  if (!isOpen) return null;

  const availableDestinations = destinationCountries[origin] || [];
  const selectedOrigin = originCountries.find((c) => c.id === origin);
  const selectedDest = availableDestinations.find((c) => c.id === destination);

  const handleOriginChange = (id: string) => {
    setOrigin(id);
    const newDests = destinationCountries[id] || [];
    setDestination(newDests.length > 0 ? newDests[0].id : "");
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
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10 my-auto text-left flex flex-col animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy-light text-white p-6 sm:p-7 shrink-0">
          <div className="absolute top-0 right-0 w-48 h-full bg-gradient-to-l from-brand-red/20 to-transparent pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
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
          <div>
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-brand-red" />
              My Nationality
            </label>
            <div className="relative">
              <select
                value={origin}
                onChange={(e) => handleOriginChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {originCountries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 2. Destination */}
          <div>
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-brand-red" />
              Destination
            </label>
            <div className="relative">
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {availableDestinations.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3. Service Required */}
          <div>
            <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-brand-red" />
              Service Required
            </label>
            <div className="relative">
              <select
                value={visaType}
                onChange={(e) => setVisaType(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50 text-xs sm:text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {visaServices.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
