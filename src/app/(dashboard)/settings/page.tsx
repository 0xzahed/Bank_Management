"use client";

import { useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Globe,
  Palette,
  Database,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "profile", label: "Profile", icon: User },
  { value: "security", label: "Security", icon: Lock },
  { value: "notifications", label: "Notifications", icon: Bell },
  { value: "preferences", label: "Preferences", icon: Palette },
  { value: "system", label: "System", icon: Database },
];

export default function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Settings</h1>
        <p className="text-sm text-dark-500 mt-1">Manage your account and system preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="card p-3 h-fit">
          {tabs.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all mb-1",
                tab === t.value
                  ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                  : "text-dark-600 hover:bg-dark-50"
              )}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {tab === "profile" && (
            <form onSubmit={handleSave} className="card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-dark-900">Profile Information</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold">
                  AD
                </div>
                <div>
                  <button type="button" className="btn-secondary">Change Avatar</button>
                  <p className="text-xs text-dark-400 mt-2">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-2">Full Name</label>
                  <input className="input-field" defaultValue="Admin User" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-2">Email</label>
                  <input type="email" className="input-field" defaultValue="admin@banksystem.sa" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-2">Phone</label>
                  <input className="input-field" defaultValue="+966 50 123 4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-2">Role</label>
                  <input className="input-field" defaultValue="Administrator" disabled />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary">
                  {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
                </button>
              </div>
            </form>
          )}

          {tab === "security" && (
            <form onSubmit={handleSave} className="card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-dark-900">Security Settings</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Current Password</label>
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} className="input-field pr-12" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">New Password</label>
                <div className="relative">
                  <input type={showNewPassword ? "text" : "password"} className="input-field pr-12" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Confirm New Password</label>
                <input type="password" className="input-field" placeholder="••••••••" required />
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                <p className="text-sm text-amber-700">
                  <Lock className="w-4 h-4 inline mr-2" />
                  Password must be at least 8 characters, include uppercase, lowercase, number, and special character.
                </p>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-dark-50">
                <div>
                  <p className="text-sm font-semibold text-dark-900">Two-Factor Authentication</p>
                  <p className="text-xs text-dark-500">Add an extra layer of security to your account</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-dark-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary">
                  {saved ? <><CheckCircle2 className="w-4 h-4" /> Updated!</> : <><Lock className="w-4 h-4" /> Update Security</>}
                </button>
              </div>
            </form>
          )}

          {tab === "notifications" && (
            <div className="card p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Bell className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-dark-900">Notification Preferences</h2>
              </div>
              {[
                { label: "Email Notifications", desc: "Receive email alerts for important events" },
                { label: "Verification Alerts", desc: "Get notified when a verification completes" },
                { label: "Document Generation", desc: "Alert when PDF/Excel generation completes" },
                { label: "New User Registration", desc: "Notify when a new user is added" },
                { label: "Security Alerts", desc: "Get alerts for suspicious activities" },
                { label: "Weekly Reports", desc: "Receive weekly summary reports" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 rounded-xl border border-dark-100">
                  <div>
                    <p className="text-sm font-semibold text-dark-900">{item.label}</p>
                    <p className="text-xs text-dark-500">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-dark-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>
              ))}
            </div>
          )}

          {tab === "preferences" && (
            <div className="card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Palette className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-dark-900">Display Preferences</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Language</label>
                <select className="input-field">
                  <option>English</option>
                  <option>العربية (Arabic)</option>
                  <option>Français (French)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Timezone</label>
                <select className="input-field">
                  <option>Asia/Riyadh (GMT+3)</option>
                  <option>Asia/Dubai (GMT+4)</option>
                  <option>Europe/London (GMT+0)</option>
                  <option>America/New_York (GMT-5)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Date Format</label>
                <select className="input-field">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-2">Currency</label>
                <select className="input-field">
                  <option>SAR (Saudi Riyal)</option>
                  <option>USD (US Dollar)</option>
                  <option>EUR (Euro)</option>
                  <option>AED (UAE Dirham)</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-dark-100">
                <div>
                  <p className="text-sm font-semibold text-dark-900">Dark Mode</p>
                  <p className="text-xs text-dark-500">Toggle dark theme for the interface</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-dark-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>
              <div className="flex justify-end">
                <button onClick={handleSave} className="btn-primary">
                  {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Preferences</>}
                </button>
              </div>
            </div>
          )}

          {tab === "system" && (
            <div className="card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-dark-900">System Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "System Version", value: "v2.4.1" },
                  { label: "Database", value: "PostgreSQL 15.4" },
                  { label: "Server Status", value: "Online" },
                  { label: "Last Backup", value: "2024-06-15 03:00 AM" },
                  { label: "Storage Used", value: "12.4 GB / 100 GB" },
                  { label: "Active Sessions", value: "8" },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-dark-50 border border-dark-100">
                    <p className="text-xs text-dark-500 mb-1">{item.label}</p>
                    <p className="text-sm font-semibold text-dark-900">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 pt-4 border-t border-dark-100">
                <button className="btn-secondary w-full">
                  <Database className="w-4 h-4" />
                  Backup Database Now
                </button>
                <button className="btn-secondary w-full">
                  <Globe className="w-4 h-4" />
                  Clear System Cache
                </button>
                <button className="btn-secondary w-full text-red-600 hover:bg-red-50 border-red-200">
                  <Database className="w-4 h-4" />
                  Reset System Data
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
