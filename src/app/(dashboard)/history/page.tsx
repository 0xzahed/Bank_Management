"use client";

import { useState } from "react";
import {
  History,
  Activity,
  LogIn,
  LogOut,
  FileText,
  ShieldCheck,
  Users,
  FileDown,
  FileSpreadsheet,
  Search,
  Download,
  Filter,
} from "lucide-react";
import { activityLogs, verifications, documents } from "@/lib/mock-data";
import { formatDateTime, timeAgo, cn } from "@/lib/utils";

const tabs = [
  { value: "activity", label: "User Activities", icon: Activity },
  { value: "verification", label: "Verification History", icon: ShieldCheck },
  { value: "documents", label: "Generated Documents", icon: FileText },
  { value: "login", label: "Login Logs", icon: LogIn },
];

const actionIcons: Record<string, { icon: typeof Activity; color: string; bg: string }> = {
  LOGIN: { icon: LogIn, color: "text-primary-600", bg: "bg-primary-50" },
  LOGOUT: { icon: LogOut, color: "text-dark-500", bg: "bg-dark-100" },
  CREATE: { icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
  UPDATE: { icon: Activity, color: "text-cyan-600", bg: "bg-cyan-50" },
  DELETE: { icon: Activity, color: "text-red-600", bg: "bg-red-50" },
  VERIFY: { icon: ShieldCheck, color: "text-blue-600", bg: "bg-blue-50" },
  GENERATE: { icon: FileDown, color: "text-accent-600", bg: "bg-accent-50" },
  EXPORT: { icon: FileSpreadsheet, color: "text-purple-600", bg: "bg-purple-50" },
  ARCHIVE: { icon: FileText, color: "text-amber-600", bg: "bg-amber-50" },
};

export default function HistoryPage() {
  const [tab, setTab] = useState("activity");
  const [search, setSearch] = useState("");

  const loginLogs = activityLogs.filter((l) => l.action === "LOGIN" || l.action === "LOGOUT");
  const generatedDocs = documents.filter((d) => d.status === "generated" || d.status === "saved");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">History & Logs</h1>
          <p className="text-sm text-dark-500 mt-1">Track all system activities and records</p>
        </div>
        <button className="btn-secondary">
          <Download className="w-4 h-4" />
          Export Logs
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-dark-50 rounded-xl overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              tab === t.value
                ? "bg-white text-primary-700 shadow-sm"
                : "text-dark-500 hover:text-dark-700"
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Search logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12"
          />
        </div>
      </div>

      {/* Content */}
      <div className="card overflow-hidden">
        {tab === "activity" && (
          <div className="divide-y divide-dark-100">
            {activityLogs
              .filter((l) => l.description.toLowerCase().includes(search.toLowerCase()) || l.userName.toLowerCase().includes(search.toLowerCase()))
              .map((log) => {
                const config = actionIcons[log.action] || actionIcons.UPDATE;
                return (
                  <div key={log.id} className="flex items-start gap-4 p-4 hover:bg-dark-50/30 transition-colors">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", config.bg)}>
                      <config.icon className={cn("w-5 h-5", config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dark-900">
                        <span className="font-semibold">{log.userName}</span>{" "}
                        <span className="text-dark-500">{log.description}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-dark-400">{formatDateTime(log.timestamp)}</span>
                        <span className="text-xs text-dark-300">•</span>
                        <span className="text-xs text-dark-400">IP: {log.ipAddress}</span>
                        <span className="text-xs text-dark-300">•</span>
                        <span className="badge-neutral">{log.module}</span>
                      </div>
                    </div>
                    <span className={cn("badge", config.bg, config.color)}>{log.action}</span>
                  </div>
                );
              })}
          </div>
        )}

        {tab === "verification" && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-50/50 border-b border-dark-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Customer</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Number</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Result</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {verifications.filter((v) => v.customerName.toLowerCase().includes(search.toLowerCase())).map((v) => (
                  <tr key={v.id} className="table-row">
                    <td className="px-4 py-3"><span className="text-sm font-semibold text-dark-900">{v.customerName}</span></td>
                    <td className="px-4 py-3"><span className="text-sm text-dark-600 font-mono">{v.verificationNumber}</span></td>
                    <td className="px-4 py-3"><span className="text-sm text-dark-500">{v.result}</span></td>
                    <td className="px-4 py-3">
                      <span className={cn("badge capitalize", v.status === "verified" && "badge-success", v.status === "failed" && "badge-danger", v.status === "pending" && "badge-warning")}>
                        {v.status}
                      </span>
                    </td>
                    <td className="px-4 py-3"><span className="text-sm text-dark-500">{formatDateTime(v.verifiedAt)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "documents" && (
          <div className="divide-y divide-dark-100">
            {generatedDocs.filter((d) => d.title.toLowerCase().includes(search.toLowerCase())).map((doc) => (
              <div key={doc.id} className="flex items-center gap-4 p-4 hover:bg-dark-50/30 transition-colors">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", doc.format === "pdf" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600")}>
                  {doc.format === "pdf" ? <FileDown className="w-5 h-5" /> : <FileSpreadsheet className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-dark-900">{doc.title}</p>
                  <p className="text-xs text-dark-500">{doc.customerName} • {doc.bankName} • {doc.size}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-dark-500">{formatDateTime(doc.createdAt)}</p>
                  <p className="text-xs text-dark-400">by {doc.createdBy}</p>
                </div>
                <button className="btn-ghost p-2"><Download className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        )}

        {tab === "login" && (
          <div className="divide-y divide-dark-100">
            {loginLogs.filter((l) => l.userName.toLowerCase().includes(search.toLowerCase())).map((log) => (
              <div key={log.id} className="flex items-center gap-4 p-4 hover:bg-dark-50/30 transition-colors">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", log.action === "LOGIN" ? "bg-primary-50 text-primary-600" : "bg-dark-100 text-dark-500")}>
                  {log.action === "LOGIN" ? <LogIn className="w-5 h-5" /> : <LogOut className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-dark-900">{log.userName}</p>
                  <p className="text-xs text-dark-500">{log.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-dark-500">{formatDateTime(log.timestamp)}</p>
                  <p className="text-xs text-dark-400">{log.ipAddress}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
