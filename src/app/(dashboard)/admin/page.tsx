"use client";

import { useState } from "react";
import {
  Shield,
  Users,
  Lock,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  KeyRound,
  Building2,
} from "lucide-react";
import { users, banks } from "@/lib/mock-data";
import { formatDateTime, cn } from "@/lib/utils";

const roleColors: Record<string, string> = {
  admin: "badge-danger",
  manager: "badge-info",
  staff: "badge-neutral",
  viewer: "badge-warning",
};

const permissions = [
  { module: "Dashboard", actions: ["view", "export"] },
  { module: "Customers", actions: ["view", "create", "edit", "delete", "export"] },
  { module: "Documents", actions: ["view", "create", "edit", "delete", "archive", "download"] },
  { module: "PDF Tools", actions: ["view", "generate", "extract", "download"] },
  { module: "Excel Tools", actions: ["view", "generate", "import", "export"] },
  { module: "Verification", actions: ["view", "verify", "export"] },
  { module: "Search", actions: ["view", "export"] },
  { module: "History", actions: ["view", "export"] },
  { module: "Settings", actions: ["view", "edit"] },
  { module: "Admin Panel", actions: ["view", "edit"] },
];

export default function AdminPage() {
  const [tab, setTab] = useState("users");
  const [search, setSearch] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);

  const filteredUsers = users.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Admin Panel</h1>
        <p className="text-sm text-dark-500 mt-1">Manage users, roles, permissions, and system settings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: users.length, icon: Users, color: "text-primary-600", bg: "bg-primary-50" },
          { label: "Active Now", value: users.filter((u) => u.status === "active").length, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Admins", value: users.filter((u) => u.role === "admin").length, icon: Shield, color: "text-red-600", bg: "bg-red-50" },
          { label: "Supported Banks", value: banks.length, icon: Building2, color: "text-accent-600", bg: "bg-accent-50" },
        ].map((stat) => (
          <div key={stat.label} className="card p-5 flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">{stat.value}</p>
              <p className="text-sm text-dark-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-dark-50 rounded-xl">
        {[
          { value: "users", label: "User Management", icon: Users },
          { value: "roles", label: "Roles & Permissions", icon: Lock },
          { value: "banks", label: "Bank Management", icon: Building2 },
        ].map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
              tab === t.value ? "bg-white text-primary-700 shadow-sm" : "text-dark-500 hover:text-dark-700"
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Users tab */}
      {tab === "users" && (
        <div className="card overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-dark-100">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10 py-2 text-sm" />
            </div>
            <button onClick={() => setShowAddUser(true)} className="btn-primary">
              <Plus className="w-4 h-4" />
              Add User
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-50/50 border-b border-dark-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">User</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase hidden md:table-cell">Last Login</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-dark-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-semibold">
                          {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-dark-900">{u.name}</p>
                          <p className="text-xs text-dark-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={roleColors[u.role]}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-sm text-dark-500">{u.lastLogin ? formatDateTime(u.lastLogin) : "Never"}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={u.status === "active" ? "badge-success" : "badge-danger"}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-2 rounded-lg hover:bg-blue-50 text-dark-400 hover:text-blue-600 transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-amber-50 text-dark-400 hover:text-amber-600 transition-colors" title="Reset Password">
                          <KeyRound className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-red-50 text-dark-400 hover:text-red-600 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Roles tab */}
      {tab === "roles" && (
        <div className="space-y-4">
          {["admin", "manager", "staff", "viewer"].map((role) => (
            <div key={role} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    role === "admin" && "bg-red-50 text-red-600",
                    role === "manager" && "bg-blue-50 text-blue-600",
                    role === "staff" && "bg-dark-100 text-dark-600",
                    role === "viewer" && "bg-amber-50 text-amber-600"
                  )}>
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-900 capitalize">{role}</h3>
                    <p className="text-xs text-dark-500">{users.filter((u) => u.role === role).length} users</p>
                  </div>
                </div>
                <button className="btn-ghost"><Edit className="w-4 h-4" /> Edit Permissions</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {permissions.map((p) => (
                  <div key={p.module} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-50 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="font-medium text-dark-700">{p.module}</span>
                    <span className="text-dark-400">({p.actions.length})</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Banks tab */}
      {tab === "banks" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {banks.map((bank) => (
            <div key={bank.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: bank.color }}>
                    {bank.code}
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-900">{bank.name}</h3>
                    <p className="text-xs text-dark-500">{bank.shortName}</p>
                  </div>
                </div>
                <span className="badge-success">Active</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark-500">Code</span>
                  <span className="font-medium text-dark-900">{bank.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-500">Short Name</span>
                  <span className="font-medium text-dark-900">{bank.shortName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-500">Customers</span>
                  <span className="font-medium text-dark-900">{Math.floor(Math.random() * 500) + 50}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-dark-100">
                <button className="btn-ghost flex-1 py-2"><Edit className="w-4 h-4" /> Edit</button>
                <button className="btn-ghost py-2 text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add user modal */}
      {showAddUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/50 backdrop-blur-sm" onClick={() => setShowAddUser(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-dark-100">
              <h2 className="text-lg font-bold text-dark-900">Add New User</h2>
              <button onClick={() => setShowAddUser(false)} className="text-dark-400 hover:text-dark-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form className="p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddUser(false); }}>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Full Name</label>
                <input className="input-field" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Email</label>
                <input type="email" className="input-field" placeholder="email@bank.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Role</label>
                <select className="input-field" required>
                  <option value="">Select role</option>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Temporary Password</label>
                <input type="password" className="input-field" placeholder="••••••••" required />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddUser(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">
                  <Plus className="w-4 h-4" />
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
