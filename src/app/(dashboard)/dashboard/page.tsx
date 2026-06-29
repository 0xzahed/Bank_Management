"use client";

import {
  Users,
  FileText,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Plus,
  Building2,
  ChevronRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import {
  dashboardStats,
  monthlyData,
  bankDistribution,
  activityLogs,
  banks,
  customers,
  verifications,
} from "@/lib/mock-data";
import { timeAgo, cn } from "@/lib/utils";
import Link from "next/link";

const statCards = [
  {
    label: "Total Customers",
    value: dashboardStats.totalCustomers,
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "from-primary-500 to-primary-600",
    bg: "bg-primary-50",
    iconColor: "text-primary-600",
  },
  {
    label: "Total Documents",
    value: dashboardStats.totalDocuments,
    change: "+8%",
    trend: "up",
    icon: FileText,
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Verifications",
    value: dashboardStats.totalVerifications,
    change: "+15%",
    trend: "up",
    icon: ShieldCheck,
    color: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    label: "Active Customers",
    value: dashboardStats.activeCustomers,
    change: "+5%",
    trend: "up",
    icon: TrendingUp,
    color: "from-accent-500 to-accent-600",
    bg: "bg-accent-50",
    iconColor: "text-accent-600",
  },
];

const verificationStats = [
  { label: "Verified", value: dashboardStats.verifiedCount, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Pending", value: dashboardStats.pendingCount, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Failed", value: dashboardStats.failedCount, icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Dashboard</h1>
          <p className="text-sm text-dark-500 mt-1">
            Welcome back, Admin. Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/search" className="btn-secondary">
            <Search className="w-4 h-4" />
            Search
          </Link>
          <Link href="/customers" className="btn-primary">
            <Plus className="w-4 h-4" />
            Add Customer
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat, i) => (
          <div
            key={stat.label}
            className="stat-card animate-slide-up group"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between mb-5">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-3deg]", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.iconColor)} />
              </div>
              <span
                className={cn(
                  "flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl",
                  stat.trend === "up"
                    ? "text-emerald-700 bg-emerald-50/80 border border-emerald-200/60"
                    : "text-red-700 bg-red-50/80 border border-red-200/60"
                )}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-dark-900 tracking-tight">{stat.value}</p>
              <p className="text-sm text-dark-500 mt-1.5 font-medium">{stat.label}</p>
            </div>
            <div
              className={cn(
                "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-80",
                stat.color
              )}
            />
            {/* Subtle glow overlay on hover */}
            <div className={cn("absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br", stat.color.replace("from-", "from-").replace("to-", "to-"))} style={{ opacity: 0.03 }} />
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Activity chart */}
        <div className="lg:col-span-2 card p-6 animate-slide-up" style={{ animationDelay: "320ms" }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-dark-900 tracking-tight">Activity Overview</h2>
              <p className="text-sm text-dark-500 mt-1">Customers, documents & verifications</p>
            </div>
            <div className="flex gap-3 px-4 py-2 rounded-2xl bg-dark-50/70 border border-dark-100/50">
              {["customers", "documents", "verifications"].map((key, i) => (
                <span
                  key={key}
                  className="flex items-center gap-1.5 text-xs font-medium text-dark-500 capitalize"
                >
                  <span
                    className={cn(
                      "w-2.5 h-2.5 rounded-full ring-2 ring-white shadow-sm",
                      i === 0 && "bg-primary-500",
                      i === 1 && "bg-blue-500",
                      i === 2 && "bg-emerald-500"
                    )}
                  />
                  {key}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDocuments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorVerifications" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" stroke="#cbd5e1" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#cbd5e1" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "1px solid rgba(226, 232, 240, 0.6)",
                  boxShadow: "0 8px 30px rgba(15, 23, 42, 0.08)",
                  fontSize: "13px",
                  padding: "12px 16px",
                }}
              />
              <Area type="monotone" dataKey="customers" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorCustomers)" />
              <Area type="monotone" dataKey="documents" stroke="#3b82f6" strokeWidth={2.5} fill="url(#colorDocuments)" />
              <Area type="monotone" dataKey="verifications" stroke="#10b981" strokeWidth={2.5} fill="url(#colorVerifications)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bank distribution */}
        <div className="card p-6 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <h2 className="text-lg font-bold text-dark-900 tracking-tight">Bank Distribution</h2>
          <p className="text-sm text-dark-500 mt-1 mb-4">Customers by bank</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={bankDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {bankDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "1px solid rgba(226, 232, 240, 0.6)",
                  boxShadow: "0 8px 30px rgba(15, 23, 42, 0.08)",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2.5 mt-4">
            {bankDistribution.map((bank) => (
              <div key={bank.name} className="flex items-center justify-between text-sm group">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full ring-2 ring-white shadow-sm" style={{ backgroundColor: bank.color }} />
                  <span className="text-dark-600 font-medium">{bank.name}</span>
                </div>
                <span className="font-bold text-dark-900">{bank.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Verification summary & Recent activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Verification summary */}
        <div className="card p-6 animate-slide-up" style={{ animationDelay: "480ms" }}>
          <h2 className="text-lg font-bold text-dark-900 tracking-tight mb-5">Verification Summary</h2>
          <div className="space-y-4">
            {verificationStats.map((v) => (
              <div key={v.label} className="flex items-center justify-between p-4 rounded-2xl bg-dark-50/50 border border-dark-100/60 transition-all hover:bg-white hover:shadow-sm hover:border-dark-200/60">
                <div className="flex items-center gap-3.5">
                  <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center", v.bg)}>
                    <v.icon className={cn("w-5 h-5", v.color)} />
                  </div>
                  <span className="text-sm font-semibold text-dark-700">{v.label}</span>
                </div>
                <span className="text-2xl font-extrabold text-dark-900">{v.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-dark-100/60">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold text-dark-500 uppercase tracking-wide">Success Rate</span>
              <span className="text-sm font-bold text-emerald-600">
                {Math.round((dashboardStats.verifiedCount / dashboardStats.totalVerifications) * 100)}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-dark-100/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 transition-all shadow-sm shadow-emerald-500/20"
                style={{
                  width: `${(dashboardStats.verifiedCount / dashboardStats.totalVerifications) * 100}%`,
                }}
              />
            </div>
          </div>
          <Link
            href="/verification"
            className="mt-5 flex items-center justify-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            View all verifications
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Recent activities */}
        <div className="lg:col-span-2 card p-6 animate-slide-up" style={{ animationDelay: "560ms" }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
                <Activity className="w-4 h-4 text-primary-600" />
              </div>
              <h2 className="text-lg font-bold text-dark-900 tracking-tight">Recent Activities</h2>
            </div>
            <Link
              href="/history"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="space-y-1">
            {activityLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3.5 p-3.5 rounded-2xl hover:bg-dark-50/50 transition-all group"
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105",
                    log.action === "LOGIN" && "bg-primary-50 text-primary-600",
                    log.action === "CREATE" && "bg-emerald-50 text-emerald-600",
                    log.action === "VERIFY" && "bg-blue-50 text-blue-600",
                    log.action === "GENERATE" && "bg-accent-50 text-accent-600",
                    log.action === "EXPORT" && "bg-purple-50 text-purple-600",
                    log.action === "ARCHIVE" && "bg-amber-50 text-amber-600",
                    log.action === "UPDATE" && "bg-cyan-50 text-cyan-600",
                    log.action === "DELETE" && "bg-red-50 text-red-600",
                    log.action === "LOGOUT" && "bg-dark-100 text-dark-500"
                  )}
                >
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-dark-900">
                    <span className="font-semibold">{log.userName}</span>{" "}
                    <span className="text-dark-500">{log.description}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-dark-400 font-medium">{timeAgo(log.timestamp)}</span>
                    <span className="text-xs text-dark-300">•</span>
                    <span className="text-xs text-dark-400">{log.module}</span>
                  </div>
                </div>
                <span className="badge-neutral hidden sm:inline-flex">{log.action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Supported banks */}
      <div className="card p-6 animate-slide-up" style={{ animationDelay: "640ms" }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
            <Building2 className="w-4 h-4 text-primary-600" />
          </div>
          <h2 className="text-lg font-bold text-dark-900 tracking-tight">Supported Banks</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {banks.map((bank) => (
            <div
              key={bank.id}
              className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-dark-100/60 hover:border-primary-200/80 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-500 cursor-pointer bg-white/50"
            >
              <div
                className="w-13 h-13 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                style={{ backgroundColor: bank.color }}
              >
                {bank.logo}
              </div>
              <span className="text-xs text-dark-600 text-center font-semibold">{bank.shortName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
