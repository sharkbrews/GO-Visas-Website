"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  ClipboardList,
  KanbanSquare,
  UserCheck,
  Users,
  Tags,
  Globe,
  Link2,
  FileType,
  DollarSign,
  FileText,
  CreditCard,
  Ticket,
  Mail,
  Bell,
  Newspaper,
  Settings,
  Building2,
  UserCog,
  MailOpen,
  Plug,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Search,
  Menu,
  X,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  children?: { label: string; href: string; icon: React.ElementType }[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  {
    label: "Applications",
    href: "/admin/applications",
    icon: ClipboardList,
    children: [
      { label: "All Applications", href: "/admin/applications", icon: ClipboardList },
      { label: "Kanban Board", href: "/admin/applications/board", icon: KanbanSquare },
      { label: "My Assigned", href: "/admin/applications/assigned", icon: UserCheck },
    ],
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: Users,
    children: [
      { label: "All Customers", href: "/admin/customers", icon: Users },
      { label: "Tags & Segments", href: "/admin/customers/tags", icon: Tags },
    ],
  },
  {
    label: "Countries & Services",
    href: "/admin/countries",
    icon: Globe,
    children: [
      { label: "Country Manager", href: "/admin/countries", icon: Globe },
      { label: "Country Pairings", href: "/admin/country-pairings", icon: Link2 },
      { label: "Visa Types", href: "/admin/visa-types", icon: FileType },
      { label: "Service Pricing", href: "/admin/services", icon: DollarSign },
    ],
  },
  { label: "Form Builder", href: "/admin/forms", icon: FileText },
  {
    label: "Finance",
    href: "/admin/invoices",
    icon: CreditCard,
    children: [
      { label: "Invoices", href: "/admin/invoices", icon: FileText },
      { label: "Payments", href: "/admin/payments", icon: CreditCard },
      { label: "Discount Codes", href: "/admin/discounts", icon: Ticket },
    ],
  },
  { label: "Email Campaigns", href: "/admin/campaigns", icon: Mail },
  { label: "Notifications", href: "/admin/notifications", icon: Bell },
  { label: "Landing Page CMS", href: "/admin/cms", icon: Newspaper },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    children: [
      { label: "General Settings", href: "/admin/settings", icon: Building2 },
      { label: "Admin Users & Roles", href: "/admin/settings/users", icon: UserCog },
      { label: "Email Templates", href: "/admin/settings/email-templates", icon: MailOpen },
      { label: "Integrations", href: "/admin/settings/integrations", icon: Plug },
    ],
  },
];

function SidebarLink({
  item,
  collapsed,
  pathname,
}: {
  item: NavItem;
  collapsed: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const isActive = pathname === item.href || (item.children?.some((c) => pathname === c.href));
  const Icon = item.icon;

  if (item.children && !collapsed) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all",
            isActive
              ? "bg-white/15 text-white"
              : "text-white/60 hover:bg-white/10 hover:text-white/90"
          )}
        >
          <Icon className="w-5 h-5 flex-shrink-0" />
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronRight
            className={cn(
              "w-4 h-4 transition-transform",
              open && "rotate-90"
            )}
          />
        </button>
        {open && (
          <div className="ml-4 mt-1 space-y-0.5 border-l border-white/10 pl-3">
            {item.children.map((child) => {
              const ChildIcon = child.icon;
              const childActive = pathname === child.href;
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-xs font-medium transition-all",
                    childActive
                      ? "bg-white/15 text-white"
                      : "text-white/50 hover:bg-white/10 hover:text-white/80"
                  )}
                >
                  <ChildIcon className="w-4 h-4 flex-shrink-0" />
                  {child.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all",
        isActive
          ? "bg-white/15 text-white"
          : "text-white/60 hover:bg-white/10 hover:text-white/90",
        collapsed && "justify-center px-2"
      )}
      title={collapsed ? item.label : undefined}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </Link>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-canvas overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col bg-brand-navy transition-all duration-300 relative",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        {/* Logo */}
        <div className={cn("p-4 flex items-center", collapsed ? "justify-center" : "gap-3")}>
          <img
            src="/logo.svg"
            alt="GO VISAS"
            className={cn(
              "brightness-0 invert transition-all",
              collapsed ? "h-8" : "h-10"
            )}
          />
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-thin">
          {navItems.map((item) => (
            <SidebarLink
              key={item.href}
              item={item}
              collapsed={collapsed}
              pathname={pathname}
            />
          ))}
        </nav>

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-gray-600" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-gray-600" />
          )}
        </button>

        {/* User */}
        <div className={cn("p-4 border-t border-white/10", collapsed && "px-2")}>
          <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
            <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              A
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Admin User</p>
                <p className="text-xs text-white/50 truncate">admin@govisas.co.uk</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 z-[51] w-64 bg-brand-navy transition-transform lg:hidden overflow-y-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 flex items-center justify-between">
          <img src="/logo.svg" alt="GO VISAS" className="h-9 brightness-0 invert" />
          <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="px-3 py-2 space-y-1">
          {navItems.map((item) => (
            <SidebarLink key={item.href} item={item} collapsed={false} pathname={pathname} />
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-canvas rounded-[var(--radius-md)] px-3 py-2 w-72">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search... (Ctrl+K)"
                className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-[var(--radius-md)] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-brand-navy flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
