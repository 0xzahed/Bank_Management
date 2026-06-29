"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Users,
  ChevronLeft,
  ChevronRight,
  Building2,
  Phone,
  Mail,
  FileText,
  ShieldCheck,
  MoreVertical,
  Download,
} from "lucide-react";
import { customers, banks } from "@/lib/mock-data";
import { formatDate, formatCurrency, cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  active: "badge-success",
  pending: "badge-warning",
  inactive: "badge-danger",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [bankFilter, setBankFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.accountNumber.includes(search) ||
      c.cifNumber.toLowerCase().includes(search.toLowerCase()) ||
      c.crNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    const matchesBank = bankFilter === "all" || c.bankId === bankFilter;
    return matchesSearch && matchesStatus && matchesBank;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-violet-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-900 tracking-tight">Customer Management</h1>
            <p className="text-sm text-dark-500 mt-0.5">
              {filtered.length} of {customers.length} customers
            </p>
          </div>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: "100ms" }}>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <input
            type="text"
            placeholder="Search by name, account, CIF, CR..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-40"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="inactive">Inactive</option>
        </select>
        <select
          value={bankFilter}
          onChange={(e) => setBankFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="all">All Banks</option>
          {banks.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden animate-slide-up" style={{ animationDelay: "200ms" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-dark-50/50 border-b border-dark-100/60">
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Bank</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden lg:table-cell">Account Number</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider hidden md:table-cell">CIF / CR</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3.5 text-xs font-bold text-dark-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="table-row group/row">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 via-primary-500 to-violet-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-md shadow-primary-500/10">
                        {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-dark-900 truncate">{c.name}</p>
                        <p className="text-xs text-dark-400 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-sm font-medium text-dark-600">{c.bankName}</span>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <span className="text-sm text-dark-600 font-mono bg-dark-50/50 px-2 py-1 rounded-lg text-xs">{c.accountNumber}</span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <div className="text-xs text-dark-500">
                      <p className="font-mono">{c.cifNumber}</p>
                      <p className="text-dark-400 font-mono">{c.crNumber}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={statusColors[c.status]}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current shadow-sm" />
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-0.5">
                      <button
                        onClick={() => setSelectedCustomer(c.id)}
                        className="p-2 rounded-xl hover:bg-primary-50 text-dark-400 hover:text-primary-600 transition-all duration-300"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-xl hover:bg-blue-50 text-dark-400 hover:text-blue-600 transition-all duration-300" title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-xl hover:bg-red-50 text-dark-400 hover:text-red-600 transition-all duration-300" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <div className="w-16 h-16 rounded-3xl bg-dark-50 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-dark-300" />
            </div>
            <p className="text-dark-500 font-medium">No customers found</p>
            <p className="text-sm text-dark-400 mt-1">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3.5 border-t border-dark-100/60">
          <p className="text-sm text-dark-500 font-medium">
            Showing <span className="text-dark-900 font-semibold">1-{filtered.length}</span> of <span className="text-dark-900 font-semibold">{filtered.length}</span>
          </p>
          <div className="flex gap-1">
            <button className="btn-ghost px-3 py-2 rounded-xl disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-3 py-2 rounded-xl bg-primary-50 text-primary-700 font-semibold text-sm shadow-sm">1</button>
            <button className="btn-ghost px-3 py-2 rounded-xl disabled:opacity-50" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Customer detail modal */}
      {selectedCustomer && (
        <CustomerDetailModal
          customer={customers.find((c) => c.id === selectedCustomer)!}
          onClose={() => setSelectedCustomer(null)}
        />
      )}

      {/* Add customer modal */}
      {showAddModal && <AddCustomerModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
}

function CustomerDetailModal({ customer, onClose }: { customer: typeof customers[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/40 backdrop-blur-md" onClick={onClose}>
      <div className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        {/* Glow behind modal */}
        <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/10 via-violet-500/5 to-accent-500/5 rounded-[2.5rem] blur-xl" />
        <div className="glass-card rounded-[2.5rem] relative">
          <div className="flex items-center justify-between p-6 border-b border-dark-100/60">
            <h2 className="text-lg font-bold text-dark-900 tracking-tight">Customer Details</h2>
            <button onClick={onClose} className="p-2 rounded-xl text-dark-400 hover:text-dark-600 hover:bg-dark-50 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-violet-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-primary-500/20">
                {customer.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark-900">{customer.name}</h3>
                <span className={cn(statusColors[customer.status], "mt-1.5")}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current shadow-sm" />
                  {customer.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Email", value: customer.email, icon: Mail, color: "text-primary-500" },
                { label: "Phone", value: customer.phone, icon: Phone, color: "text-blue-500" },
                { label: "National ID", value: customer.nationalId, icon: Users, color: "text-violet-500" },
                { label: "Bank", value: customer.bankName, icon: Building2, color: "text-accent-500" },
                { label: "Account Number", value: customer.accountNumber, icon: Building2, color: "text-emerald-500" },
                { label: "CIF Number", value: customer.cifNumber, icon: ShieldCheck, color: "text-cyan-500" },
                { label: "CR Number", value: customer.crNumber, icon: ShieldCheck, color: "text-teal-500" },
                { label: "Serial Number", value: customer.serialNumber, icon: ShieldCheck, color: "text-indigo-500" },
                { label: "Address", value: `${customer.address}, ${customer.city}`, icon: Building2, color: "text-amber-500" },
                { label: "Balance", value: formatCurrency(customer.balance), icon: Building2, color: "text-emerald-600" },
                { label: "Documents", value: `${customer.totalDocuments} files`, icon: FileText, color: "text-blue-500" },
                { label: "Verifications", value: `${customer.totalVerifications} records`, icon: ShieldCheck, color: "text-primary-500" },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-2xl bg-dark-50/50 border border-dark-100/60 transition-all hover:bg-white hover:shadow-sm hover:border-dark-200/60">
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className={cn("w-4 h-4", item.color)} />
                    <span className="text-xs font-semibold text-dark-500 uppercase tracking-wide">{item.label}</span>
                  </div>
                  <p className="text-sm font-bold text-dark-900">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-primary-50/80 to-violet-50/50 border border-primary-100/60">
              <div>
                <p className="text-xs font-semibold text-dark-500 uppercase tracking-wide">Customer Since</p>
                <p className="text-sm font-bold text-dark-900 mt-1">{formatDate(customer.createdAt)}</p>
              </div>
              <button className="btn-primary shadow-lg shadow-primary-500/20">
                <Download className="w-4 h-4" />
                Export Info
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddCustomerModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/40 backdrop-blur-md" onClick={onClose}>
      <div className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        {/* Glow behind modal */}
        <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/10 via-violet-500/5 to-accent-500/5 rounded-[2.5rem] blur-xl" />
        <div className="glass-card rounded-[2.5rem] relative">
          <div className="flex items-center justify-between p-6 border-b border-dark-100/60">
            <h2 className="text-lg font-bold text-dark-900 tracking-tight">Add New Customer</h2>
            <button onClick={onClose} className="p-2 rounded-xl text-dark-400 hover:text-dark-600 hover:bg-dark-50 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form className="p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Full Name", placeholder: "John Doe", required: true },
                { label: "National ID", placeholder: "10 digits", required: true },
                { label: "Email", placeholder: "email@example.com", type: "email", required: true },
                { label: "Phone", placeholder: "+966 5X XXX XXXX", required: true },
                { label: "Account Number", placeholder: "SA03 8000...", required: true },
                { label: "CIF Number", placeholder: "CIF-XXXXXX" },
                { label: "CR Number", placeholder: "CR-XXXXXXXXX" },
                { label: "Serial Number", placeholder: "SN-XXXXXX" },
                { label: "City", placeholder: "Riyadh" },
                { label: "Address", placeholder: "District, Street" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-semibold text-dark-700 mb-2">{field.label}</label>
                  <input className="input-field" placeholder={field.placeholder} required={field.required} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">Bank</label>
                <select className="input-field" required>
                  <option value="">Select bank</option>
                  {banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
              <button type="submit" className="btn-primary flex-1 shadow-lg shadow-primary-500/20">
                <Plus className="w-4 h-4" />
                Add Customer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
