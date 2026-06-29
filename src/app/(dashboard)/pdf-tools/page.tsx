"use client";

import { useState } from "react";
import {
  FileDown,
  FileText,
  Upload,
  Download,
  Eye,
  Scan,
  FileSearch,
  Loader2,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { customers, banks, documents } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const pdfFiles = documents.filter((d) => d.format === "pdf");

export default function PdfToolsPage() {
  const [generating, setGenerating] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedBank, setSelectedBank] = useState("");

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  const handleExtract = () => {
    setExtracting(true);
    setTimeout(() => setExtracting(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-dark-900">PDF Tools</h1>
        <p className="text-sm text-dark-500 mt-1">Generate, read, extract, store, and download PDF files</p>
      </div>

      {/* Action cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Generate PDF", desc: "Create bank statement PDFs", icon: FileDown, color: "from-red-500 to-red-600", bg: "bg-red-50", iconColor: "text-red-600" },
          { title: "Read PDF", desc: "View existing PDF files", icon: Eye, color: "from-blue-500 to-blue-600", bg: "bg-blue-50", iconColor: "text-blue-600" },
          { title: "Extract Data", desc: "Extract data from PDFs", icon: Scan, color: "from-purple-500 to-purple-600", bg: "bg-purple-50", iconColor: "text-purple-600" },
          { title: "Store & Download", desc: "Save and download PDFs", icon: Download, color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", iconColor: "text-emerald-600" },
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

      {/* Generate PDF form */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileDown className="w-5 h-5 text-red-600" />
          <h2 className="text-lg font-semibold text-dark-900">Generate Bank Statement PDF</h2>
        </div>
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-2">Customer</label>
            <select value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)} className="input-field" required>
              <option value="">Select customer</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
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
            <label className="block text-sm font-medium text-dark-700 mb-2">Statement Period</label>
            <select className="input-field" required>
              <option value="">Select period</option>
              <option>January 2024</option>
              <option>February 2024</option>
              <option>March 2024</option>
              <option>Q1 2024</option>
              <option>Q2 2024</option>
              <option>Custom Range</option>
            </select>
          </div>
          <div className="md:col-span-3 flex justify-end">
            <button type="submit" disabled={generating} className="btn-primary disabled:opacity-60">
              {generating ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Generating PDF...</>
              ) : (
                <><FileDown className="w-4 h-4" /> Generate PDF</>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Extract PDF data */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileSearch className="w-5 h-5 text-purple-600" />
          <h2 className="text-lg font-semibold text-dark-900">Extract PDF Data</h2>
        </div>
        <div className="border-2 border-dashed border-dark-200 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-sm font-medium text-dark-700 mb-1">Drop PDF file here or click to upload</p>
          <p className="text-xs text-dark-400 mb-4">Supports PDF files up to 10MB</p>
          <button onClick={handleExtract} disabled={extracting} className="btn-secondary disabled:opacity-60">
            {extracting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Extracting...</>
            ) : (
              <><Scan className="w-4 h-4" /> Select & Extract</>
            )}
          </button>
        </div>
      </div>

      {/* Stored PDFs */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-dark-100">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-semibold text-dark-900">Stored PDF Files</h2>
          </div>
          <span className="badge-info">{pdfFiles.length} files</span>
        </div>
        <div className="divide-y divide-dark-100">
          {pdfFiles.map((pdf) => (
            <div key={pdf.id} className="flex items-center gap-4 p-4 hover:bg-dark-50/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-900 truncate">{pdf.title}</p>
                <div className="flex items-center gap-2 text-xs text-dark-400">
                  <span>{pdf.customerName}</span>
                  <span>•</span>
                  <span>{pdf.bankName}</span>
                  <span>•</span>
                  <span>{pdf.size}</span>
                </div>
              </div>
              <button className="btn-ghost p-2"><Eye className="w-4 h-4" /></button>
              <button className="btn-ghost p-2"><Download className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
