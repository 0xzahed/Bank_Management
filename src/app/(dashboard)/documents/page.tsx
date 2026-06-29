"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  FileText,
  FileDown,
  FileSpreadsheet,
  Archive,
  Edit,
  Trash2,
  Download,
  Eye,
  FolderOpen,
} from "lucide-react";
import { documents } from "@/lib/mock-data";
import { formatDate, cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  draft: "badge-neutral",
  saved: "badge-info",
  archived: "badge-warning",
  generated: "badge-success",
};

const typeIcons: Record<string, typeof FileText> = {
  bank_statement: FileText,
  verification: FileText,
  report: FileSpreadsheet,
  letter: FileText,
  contract: FileText,
};

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState("all");

  const filtered = documents.filter((d) => {
    const matchesSearch = d.title.toLowerCase().includes(search.toLowerCase()) || d.customerName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    const matchesFormat = formatFilter === "all" || d.format === formatFilter;
    return matchesSearch && matchesStatus && matchesFormat;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-400 via-blue-500 to-primary-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-900 tracking-tight">Document Management</h1>
            <p className="text-sm text-dark-500 mt-0.5">{filtered.length} documents</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">
            <Archive className="w-4 h-4" />
            Archived
          </button>
          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            New Document
          </button>
        </div>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: "100ms" }}>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <input type="text" placeholder="Search documents..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-12" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field sm:w-40">
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="saved">Saved</option>
          <option value="archived">Archived</option>
          <option value="generated">Generated</option>
        </select>
        <select value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)} className="input-field sm:w-36">
          <option value="all">All Formats</option>
          <option value="pdf">PDF</option>
          <option value="excel">Excel</option>
          <option value="doc">Doc</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((doc, i) => {
          const Icon = doc.format === "excel" ? FileSpreadsheet : doc.format === "pdf" ? FileDown : FileText;
          return (
            <div key={doc.id} className="card p-6 animate-slide-up group" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                  doc.format === "pdf" && "bg-red-50 text-red-600",
                  doc.format === "excel" && "bg-emerald-50 text-emerald-600",
                  doc.format === "doc" && "bg-blue-50 text-blue-600"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={statusColors[doc.status]}>{doc.status}</span>
              </div>
              <h3 className="font-semibold text-dark-900 mb-1 truncate">{doc.title}</h3>
              <p className="text-sm text-dark-500 mb-3">{doc.customerName}</p>
              <div className="flex items-center gap-2 text-xs text-dark-400 mb-4">
                <span>{doc.bankName}</span>
                <span>•</span>
                <span>{doc.size}</span>
                <span>•</span>
                <span>{formatDate(doc.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1 pt-4 border-t border-dark-100/60">
                <button className="btn-ghost flex-1 py-2 rounded-xl"><Eye className="w-4 h-4" /> View</button>
                <button className="btn-ghost py-2 rounded-xl"><Download className="w-4 h-4" /></button>
                <button className="btn-ghost py-2 rounded-xl"><Edit className="w-4 h-4" /></button>
                <button className="btn-ghost py-2 rounded-xl text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card py-16 text-center">
          <div className="w-16 h-16 rounded-3xl bg-dark-50 flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-8 h-8 text-dark-300" />
          </div>
          <p className="text-dark-500 font-medium">No documents found</p>
          <p className="text-sm text-dark-400 mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
