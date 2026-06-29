"use client";

import { useState } from "react";
import {
  FileSpreadsheet,
  Upload,
  Download,
  FilePlus,
  Loader2,
  Eye,
  Table,
} from "lucide-react";
import { documents, customers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const excelFiles = documents.filter((d) => d.format === "excel");

export default function ExcelToolsPage() {
  const [generating, setGenerating] = useState(false);
  const [importing, setImporting] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => setImporting(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Excel Tools</h1>
        <p className="text-sm text-dark-500 mt-1">Generate, import, export, and process Excel files</p>
      </div>

      {/* Action cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Generate Excel", desc: "Create Excel reports", icon: FilePlus, bg: "bg-emerald-50", iconColor: "text-emerald-600" },
          { title: "Import Excel", desc: "Upload Excel data", icon: Upload, bg: "bg-blue-50", iconColor: "text-blue-600" },
          { title: "Export Excel", desc: "Download data as Excel", icon: Download, bg: "bg-purple-50", iconColor: "text-purple-600" },
          { title: "Process Data", desc: "Transform Excel data", icon: Table, bg: "bg-accent-50", iconColor: "text-accent-600" },
        ].map((card, i) => (
          <div key={card.title} className="card p-5 animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", card.bg)}>
              <card.icon className={cn("w-6 h-6", card.iconColor)} />
            </div>
            <h3 className="font-semibold text-dark-900 mb-1">{card.title}</h3>
            <p className="text-sm text-dark-500">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Generate & Export */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <FilePlus className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-dark-900">Generate Excel Report</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-2">Report Type</label>
              <select className="input-field">
                <option>Customer Summary Report</option>
                <option>Bank Statement Summary</option>
                <option>Verification Report</option>
                <option>Activity Log Report</option>
                <option>Custom Report</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-2">Data Range</label>
              <select className="input-field">
                <option>All Data</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 3 Months</option>
                <option>Custom Range</option>
              </select>
            </div>
            <button onClick={handleGenerate} disabled={generating} className="btn-primary w-full disabled:opacity-60">
              {generating ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
              ) : (
                <><FilePlus className="w-4 h-4" /> Generate Excel</>
              )}
            </button>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Upload className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-dark-900">Import Excel Data</h2>
          </div>
          <div className="border-2 border-dashed border-dark-200 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-dark-700 mb-1">Drop Excel file here or click to upload</p>
            <p className="text-xs text-dark-400 mb-4">Supports .xlsx, .xls files up to 10MB</p>
            <button onClick={handleImport} disabled={importing} className="btn-secondary disabled:opacity-60">
              {importing ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Importing...</>
              ) : (
                <><Upload className="w-4 h-4" /> Select File</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stored Excel files */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-dark-100">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-dark-900">Excel Files</h2>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary">
              <Download className="w-4 h-4" />
              Export All
            </button>
          </div>
        </div>
        <div className="divide-y divide-dark-100">
          {excelFiles.map((file) => (
            <div key={file.id} className="flex items-center gap-4 p-4 hover:bg-dark-50/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-900 truncate">{file.title}</p>
                <div className="flex items-center gap-2 text-xs text-dark-400">
                  <span>{file.customerName}</span>
                  <span>•</span>
                  <span>{file.bankName}</span>
                  <span>•</span>
                  <span>{file.size}</span>
                </div>
              </div>
              <button className="btn-ghost p-2"><Eye className="w-4 h-4" /></button>
              <button className="btn-ghost p-2"><Download className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick export */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-dark-900 mb-4">Quick Export</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Export Customers", count: customers.length },
            { label: "Export Documents", count: documents.length },
            { label: "Export All Data", count: customers.length + documents.length },
          ].map((exp) => (
            <button key={exp.label} className="flex items-center justify-between p-4 rounded-xl border border-dark-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all">
              <div>
                <p className="text-sm font-semibold text-dark-900">{exp.label}</p>
                <p className="text-xs text-dark-400">{exp.count} records</p>
              </div>
              <Download className="w-5 h-5 text-emerald-600" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
