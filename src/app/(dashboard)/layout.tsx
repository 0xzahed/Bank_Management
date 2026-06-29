"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  ShieldCheck,
  Search,
  History,
  Settings,
  FileSpreadsheet,
  FileDown,
  Building2,
  ChevronLeft,
  LogOut,
  UserCircle,
  Bell,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Verification", href: "/verification", icon: ShieldCheck },
  { label: "Search", href: "/search", icon: Search },
  { label: "PDF Tools", href: "/pdf-tools", icon: FileDown },
  { label: "Excel Tools", href: "/excel-tools", icon: FileSpreadsheet },
  { label: "History & Logs", href: "/history", icon: History },
  { label: "Admin Panel", href: "/admin", icon: Building2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-mesh-animated">
      {/* Animated decorative blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="blur-dot w-96 h-96 bg-primary-400/20 top-[-10%] left-[-5%] animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="blur-dot w-80 h-80 bg-blue-400/15 top-[30%] right-[-10%] animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="blur-dot w-72 h-72 bg-violet-400/12 bottom-[10%] left-[20%] animate-float"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="blur-dot w-64 h-64 bg-emerald-400/10 bottom-[-5%] right-[10%] animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-dark-900/40 backdrop-blur-md z-40 lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen z-50 flex flex-col bg-white/85 backdrop-blur-2xl border-r border-white/60 transition-all duration-300 shadow-xl shadow-dark-900/5",
          collapsed ? "w-20" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-dark-100/50 h-16">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-violet-500 flex items-center justify-center shadow-lg shadow-primary-500/30 flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <h1 className="text-lg font-bold bg-gradient-to-r from-primary-600 to-violet-600 bg-clip-text text-transparent">
                  BankHub
                </h1>
                <p className="text-[10px] text-dark-400 tracking-wide uppercase">
                  Banking Management
                </p>
              </div>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-dark-400 hover:text-dark-600 p-1 rounded-lg hover:bg-dark-100/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "sidebar-link group relative",
                  isActive && "sidebar-link-active",
                  collapsed && "justify-center px-3"
                )}
                title={collapsed ? item.label : undefined}
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0",
                    isActive
                      ? "bg-white/20"
                      : "bg-dark-50/60 group-hover:bg-primary-100/40"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110",
                      isActive
                        ? "text-white"
                        : "text-dark-400 group-hover:text-primary-600"
                    )}
                  />
                </div>
                {!collapsed && <span className="font-medium">{item.label}</span>}
                {isActive && !collapsed && (
                  <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white/80 shadow-sm" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-dark-100/50 p-3">
          <div
            className={cn(
              "flex items-center gap-3 rounded-2xl p-2.5 hover:bg-primary-50/40 transition-all duration-300 cursor-pointer",
              collapsed && "justify-center"
            )}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-violet-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-md shadow-primary-500/20">
              AU
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-900 truncate">
                  Admin User
                </p>
                <p className="text-xs text-dark-400 truncate">
                  admin@bankhub.sa
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <Link
              href="/"
              className="mt-2 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-dark-500 hover:bg-red-50/60 hover:text-red-600 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Link>
          )}
        </div>

        {/* Collapse toggle - desktop */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-7 h-7 rounded-full bg-white border border-primary-200 items-center justify-center text-primary-500 hover:text-primary-700 hover:border-primary-400 transition-all shadow-md shadow-primary-500/10 hover:shadow-lg hover:shadow-primary-500/20"
        >
          <ChevronLeft
            className={cn("w-4 h-4 transition-transform duration-300", collapsed && "rotate-180")}
          />
        </button>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/70 backdrop-blur-2xl border-b border-white/40 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-dark-500 hover:text-dark-700 hover:bg-white/80 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50/70 border border-emerald-200/40">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500/30" />
              <span className="text-xs font-medium text-emerald-700">
                System Online
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button className="relative p-2.5 rounded-2xl hover:bg-white/80 transition-all duration-300">
              <Bell className="w-5 h-5 text-dark-500" />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent-500 ring-2 ring-white" />
            </button>
            <button className="p-2.5 rounded-2xl hover:bg-white/80 transition-all duration-300">
              <UserCircle className="w-5 h-5 text-dark-500" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
