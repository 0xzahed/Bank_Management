"use client";

import { useState } from "react";
import {
  Search as SearchIcon,
  Users,
  FileText,
  ShieldCheck,
  Calendar,
  Hash,
  Building2,
  User,
  ChevronRight,
} from "lucide-react";
import { customers, documents, verifications, banks } from "@/lib/mock-data";
import { formatDate, cn } from "@/lib/utils";

const searchFields = [
  { value: "name", label: "Customer Name", icon: User },
  { value: "account", label: "Account Number", icon: Hash },
  { value: "reference", label: "Reference Number", icon: Hash },
  { value: "cif", label: "CIF Number", icon: Hash },
  { value: "cr", label: "CR Number", icon: Hash },
  { value: "serial", label: "Serial Number", icon: Hash },
  { value: "date", label: "Date", icon: Calendar },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [field, setField] = useState("name");
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const q = query.toLowerCase();
    let matched: any[] = [];

    if (field === "name") {
      matched = customers.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({ ...c, type: "customer" }));
    } else if (field === "account") {
      matched = customers.filter((c) => c.accountNumber.includes(query)).map((c) => ({ ...c, type: "customer" }));
    } else if (field === "cif") {
      matched = customers.filter((c) => c.cifNumber.toLowerCase().includes(q)).map((c) => ({ ...c, type: "customer" }));
    } else if (field === "cr") {
      matched = customers.filter((c) => c.crNumber.toLowerCase().includes(q)).map((c) => ({ ...c, type: "customer" }));
    } else if (field === "serial") {
      matched = customers.filter((c) => c.serialNumber.toLowerCase().includes(q)).map((c) => ({ ...c, type: "customer" }));
    } else if (field === "reference") {
      matched = verifications.filter((v) => v.verificationNumber.toLowerCase().includes(q)).map((v) => ({ ...v, type: "verification" }));
    } else if (field === "date") {
      matched = [...customers, ...documents].filter((item: any) => formatDate(item.createdAt).includes(query)).map((item: any) => ({ ...item, type: item.bankName ? "customer" : "document" }));
    }

    setResults(matched);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Search System</h1>
        <p className="text-sm text-dark-500 mt-1">Search across customers, documents, and verifications</p>
      </div>

      {/* Search form */}
      <div className="card p-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {searchFields.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setField(f.value)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  field === f.value
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                    : "bg-dark-50 text-dark-600 hover:bg-dark-100"
                )}
              >
                <f.icon className="w-4 h-4" />
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <input
                type="text"
                placeholder={`Search by ${searchFields.find((f) => f.value === field)?.label}...`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input-field pl-12"
                required
              />
            </div>
            <button type="submit" className="btn-primary px-8">
              <SearchIcon className="w-4 h-4" />
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {searched && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-900">
              Results ({results.length})
            </h2>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <SearchIcon className="w-12 h-12 text-dark-300 mx-auto mb-3" />
              <p className="text-dark-500">No results found for "{query}"</p>
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((r, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-xl border border-dark-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer"
                >
                  <div className={cn(
                    "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0",
                    r.type === "customer" && "bg-primary-50 text-primary-600",
                    r.type === "verification" && "bg-emerald-50 text-emerald-600",
                    r.type === "document" && "bg-blue-50 text-blue-600"
                  )}>
                    {r.type === "customer" && <Users className="w-5 h-5" />}
                    {r.type === "verification" && <ShieldCheck className="w-5 h-5" />}
                    {r.type === "document" && <FileText className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-dark-900">
                      {r.name || r.title || r.customerName}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      {r.bankName && (
                        <span className="text-xs text-dark-500 flex items-center gap-1">
                          <Building2 className="w-3 h-3" /> {r.bankName}
                        </span>
                      )}
                      {r.accountNumber && (
                        <span className="text-xs text-dark-400 font-mono">{r.accountNumber}</span>
                      )}
                      {r.cifNumber && (
                        <span className="text-xs text-dark-400">{r.cifNumber}</span>
                      )}
                      {r.verificationNumber && (
                        <span className="text-xs text-dark-400 font-mono">{r.verificationNumber}</span>
                      )}
                    </div>
                  </div>
                  <span className={cn(
                    "badge capitalize",
                    r.status === "active" && "badge-success",
                    r.status === "pending" && "badge-warning",
                    r.status === "inactive" && "badge-danger",
                    r.status === "verified" && "badge-success",
                    r.status === "failed" && "badge-danger",
                    r.status === "saved" && "badge-info",
                    r.status === "draft" && "badge-neutral",
                    r.status === "archived" && "badge-warning",
                    r.status === "generated" && "badge-success",
                  )}>
                    {r.status}
                  </span>
                  <ChevronRight className="w-5 h-5 text-dark-300" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
