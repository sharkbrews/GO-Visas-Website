"use client";

import { useState } from "react";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { CountryFlag } from "@/components/ui/country-flag";

const allDestinations = [
  { name: "United States", flag: "🇺🇸", continent: "North America", visa: "Tourist Visa", price: 149, slug: "united-states", image: "/images/destinations/usa.jpg", processing: "5–15 days" },
  { name: "Canada", flag: "🇨🇦", continent: "North America", visa: "Tourist Visa", price: 129, slug: "canada", image: "/images/destinations/canada.jpg", processing: "7–20 days" },
  { name: "Australia", flag: "🇦🇺", continent: "Oceania", visa: "Tourist Visa", price: 169, slug: "australia", image: "/images/destinations/australia.jpg", processing: "10–25 days" },
  { name: "UAE", flag: "🇦🇪", continent: "Asia", visa: "Tourist Visa", price: 89, slug: "uae", image: "/images/destinations/uae.jpg", processing: "3–7 days" },
  { name: "Japan", flag: "🇯🇵", continent: "Asia", visa: "Tourist Visa", price: 139, slug: "japan", image: "/images/destinations/japan.jpg", processing: "5–14 days" },
  { name: "India", flag: "🇮🇳", continent: "Asia", visa: "Tourist Visa", price: 79, slug: "india", image: "/images/destinations/india.jpg", processing: "4–12 days" },
  { name: "France", flag: "🇫🇷", continent: "Europe", visa: "Schengen Visa", price: 119, slug: "france", image: "/images/destinations/france.jpg", processing: "5–12 days" },
  { name: "Switzerland", flag: "🇨🇭", continent: "Europe", visa: "Schengen Visa", price: 129, slug: "switzerland", image: "/images/destinations/switzerland.jpg", processing: "5–12 days" },
  { name: "Netherlands", flag: "🇳🇱", continent: "Europe", visa: "Schengen Visa", price: 119, slug: "netherlands", image: "/images/destinations/netherlands.jpg", processing: "5–12 days" },
  { name: "Singapore", flag: "🇸🇬", continent: "Asia", visa: "Tourist Visa", price: 99, slug: "singapore", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=300&fit=crop", processing: "3–7 days" },
  { name: "Thailand", flag: "🇹🇭", continent: "Asia", visa: "Tourist Visa", price: 59, slug: "thailand", image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&h=300&fit=crop", processing: "3–5 days" },
  { name: "Germany", flag: "🇩🇪", continent: "Europe", visa: "Schengen Visa", price: 119, slug: "germany", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=300&fit=crop", processing: "10–15 days" },
];

const continents = ["All", "North America", "Europe", "Asia", "Oceania", "Africa"];

export default function DestinationsPage() {
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");

  const filtered = allDestinations.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesContinent = continent === "All" || d.continent === continent;
    return matchesSearch && matchesContinent;
  });

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-dark to-[#001030] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Popular Visa Destinations</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Explore visa services for 50+ countries worldwide. Find your destination and start your application today.
          </p>
        </div>
      </section>

      <section className="py-12 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search destinations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-11 h-12 text-base"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {continents.map((c) => (
                <button
                  key={c}
                  onClick={() => setContinent(c)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    continent === c
                      ? "bg-brand-navy text-white shadow-sm"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((dest) => (
              <Link key={dest.slug} href={`/destinations/${dest.slug}`}>
                <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <CountryFlag flag={dest.flag} name={dest.name} className="w-7 h-5 object-cover rounded shadow-md border border-white/40" />
                      <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 text-xs">{dest.continent}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-bold text-white">{dest.name}</h3>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm text-muted">{dest.visa}</p>
                        <p className="text-lg font-bold text-brand-navy">
                          From <span className="text-brand-red">£{dest.price}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted">Processing</p>
                        <p className="text-sm font-medium text-brand-navy">{dest.processing}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full gap-1 group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all">
                      View Details
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-500">No destinations found</h3>
              <p className="text-sm text-muted">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
