"use client";

import { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Building2,
  ArrowRight,
  Loader2,
  History,
} from "lucide-react";
import { verifications, banks, customers } from "@/lib/mock-data";
import { formatDateTime, cn } from "@/lib/utils";

const statusConfig = {
  verified: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", badge: "badge-success", label: "Verified" },
  failed: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", badge: "badge-danger", label: "Failed" },
  pending: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50", badge: "badge-warning", label: "Pending" },
};

const verificationTypes = [
  { value: "reference", label: "Reference Number", placeholder: "REF-XXXX-2024-XXXXXX" },
  { value: "cif", label: "CIF Number", placeholder: "CIF-XXXXXX" },
  { value: "cr", label: "Commercial Registration (CR)", placeholder: "CR-XXXXXXXXX" },
  { value: "serial", label: "Serial Number", placeholder: "SN-XXXX-XXXXXX" },
];

export default function VerificationPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [verifying, setVerifying] = useState(false);
  const [verificationType, setVerificationType] = useState("reference");
  const [selectedBank, setSelectedBank] = useState("");
  const [verificationNumber, setVerificationNumber] = useState("");

  const filtered = verifications.filter((v) => {
    const matchesSearch = v.customerName.toLowerCase().includes(search.toLowerCase()) || v.verificationNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setTimeout(() => setVerifying(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-dark-900 tracking-tight">Automated Verification</h1>
          <p className="text-sm text-dark-500 mt-0.5">Verify documents using official bank verification systems</p>
        </div>
      </div>

      {/* Verification form */}
      <div className="card p-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-primary-600" />
          </div>
          <h2 className="text-lg font-bold text-dark-900 tracking-tight">New Verification</h2>
        </div>
        <form onSubmit={handleVerify} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-2">Verification Type</label>
            <select value={verificationType} onChange={(e) => setVerificationType(e.target.value)} className="input-field">
              {verificationTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-2">Bank</label>
            <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)} className="input-field" required>
              <option value="">Select bank</option>
              {banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-2">Verification Number</label>
            <input
              className="input-field"
              placeholder={verificationTypes.find((t) => t.value === verificationType)?.placeholder}
              value={verificationNumber}
              onChange={(e) => setVerificationNumber(e.target.value)}
              required
            />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={verifying} className="btn-primary w-full disabled:opacity-60">
              {verifying ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</>
              ) : (
                <><ShieldCheck className="w-4 h-4" /> Verify Now</>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 animate-slide-up" style={{ animationDelay: "200ms" }}>
        {(["verified", "pending", "failed"] as const).map((status) => {
          const config = statusConfig[status];
          const count = verifications.filter((v) => v.status === status).length;
          return (
            <div key={status} className="stat-card p-5 flex items-center gap-4">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", config.bg)}>
                <config.icon className={cn("w-6 h-6", config.color)} />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-dark-900 tracking-tight">{count}</p>
                <p className="text-sm text-dark-500 font-medium">{config.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verification history */}
      <div className="card overflow-hidden animate-slide-up" style={{ animationDelay: "300ms" }}>
        <div className="flex items-center justify-between p-4 border-b border-dark-100/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
              <History className="w-4 h-4 text-primary-600" />
            </div>
            <h2 className="text-lg font-bold text-dark-900 tracking-tight">Verification History</h2>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
              <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10 py-2 text-sm" />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-36 py-2 text-sm">
              <option value="all">All</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-dark-50/50 border-b border-dark-100/60">
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Bank</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden md:table-cell">Type</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden lg:table-cell">Number</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden lg:table-cell">Result</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden sm:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const config = statusConfig[v.status];
                return (
                  <tr key={v.id} className="table-row">
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-dark-900">{v.customerName}</p>
                    </td>
                    <td className="px-4 py-3.5"><span className="text-sm font-medium text-dark-600">{v.bankName}</span></td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="badge-neutral uppercase">{v.verificationType}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-dark-600 font-mono bg-dark-50/50 px-2 py-1 rounded-lg text-xs">{v.verificationNumber}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-dark-500">{v.result}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={config.badge}>
                        <config.icon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <span className="text-sm text-dark-500">{formatDateTime(v.verifiedAt)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
