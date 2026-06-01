"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  ClipboardList,
  FilePlus,
  FileText,
  User,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  HelpCircle,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

const portalNav = [
  { label: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
  { label: "New Application", href: "/portal/apply", icon: FilePlus },
  { label: "My Applications", href: "/portal/applications", icon: ClipboardList },
  { label: "My Invoices", href: "/portal/invoices", icon: CreditCard },
  { label: "Documents", href: "/portal/documents", icon: FileText },
  { label: "Notifications", href: "/portal/notifications", icon: Bell },
  { label: "My Profile", href: "/portal/profile", icon: User },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Skip layout for login/register pages
  if (pathname === "/portal/login" || pathname === "/portal/register" || pathname === "/portal/forgot-password") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top Nav */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-gray-500 hover:text-gray-700" onClick={() => setMobileOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
              <Link href="/" className="flex items-center gap-2">
                <img src="/logo.svg" alt="GO VISAS" className="h-9" />
              </Link>
            </div>

            {/* Center — Navigation (desktop) */}
            <nav className="hidden lg:flex items-center gap-1">
              {portalNav.slice(0, 5).map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-colors",
                      isActive
                        ? "bg-brand-red/10 text-brand-red"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right */}
            <div className="flex items-center gap-3">
              <Link href="/portal/notifications" className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-[var(--radius-md)] transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full" />
              </Link>
              <a
                href="https://wa.me/442012345678?text=Hello, I need help with my visa application"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-[var(--radius-md)] transition-colors"
                title="WhatsApp Support"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-[var(--radius-md)] hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-navy flex items-center justify-center text-white text-sm font-bold">
                    S
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">Sarah M.</span>
                  <ChevronDown className="w-3 h-3 text-gray-400 hidden sm:block" />
                </button>
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-lg z-20 overflow-hidden animate-scale-in">
                      <div className="p-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-brand-navy">Sarah Mitchell</p>
                        <p className="text-xs text-muted">sarah@email.com</p>
                      </div>
                      <div className="py-1">
                        <Link href="/portal/profile" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <User className="w-4 h-4" /> My Profile
                        </Link>
                        <Link href="/portal/notifications" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <Bell className="w-4 h-4" /> Notifications
                        </Link>
                        <Link href="/contact" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <HelpCircle className="w-4 h-4" /> Help & Support
                        </Link>
                      </div>
                      <div className="border-t border-gray-100 py-1">
                        <button className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 w-full">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={cn("fixed inset-0 z-50 bg-black/50 transition-opacity lg:hidden", mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none")} onClick={() => setMobileOpen(false)} />
      <aside className={cn("fixed top-0 left-0 bottom-0 z-[51] w-72 bg-white transition-transform lg:hidden overflow-y-auto shadow-xl", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <img src="/logo.svg" alt="GO VISAS" className="h-9" />
          <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {portalNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors",
                  isActive ? "bg-brand-red/10 text-brand-red" : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
