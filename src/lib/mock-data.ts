export interface Bank {
  id: string;
  name: string;
  shortName: string;
  code: string;
  color: string;
  logo: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationalId: string;
  accountNumber: string;
  bankId: string;
  bankName: string;
  cifNumber: string;
  crNumber: string;
  serialNumber: string;
  status: "active" | "inactive" | "pending";
  createdAt: string;
  totalDocuments: number;
  totalVerifications: number;
  balance: number;
  address: string;
  city: string;
}

export interface Document {
  id: string;
  title: string;
  type: "bank_statement" | "verification" | "report" | "letter" | "contract";
  customerId: string;
  customerName: string;
  bankName: string;
  status: "draft" | "saved" | "archived" | "generated";
  format: "pdf" | "excel" | "doc";
  size: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface VerificationRecord {
  id: string;
  customerId: string;
  customerName: string;
  bankName: string;
  verificationType: "reference" | "cif" | "cr" | "serial";
  verificationNumber: string;
  status: "verified" | "failed" | "pending";
  result: string;
  verifiedAt: string;
  verifiedBy: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  description: string;
  timestamp: string;
  ipAddress: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "staff" | "viewer";
  status: "active" | "inactive" | "suspended";
  lastLogin: string;
  avatar: string;
  permissions: string[];
}

export const banks: Bank[] = [
  { id: "b1", name: "Al Rajhi Bank", shortName: "Al Rajhi", code: "RJHI", color: "#1a5ca8", logo: "AR" },
  { id: "b2", name: "Alinma Bank", shortName: "Alinma", code: "ALINMA", color: "#7b2d8e", logo: "AL" },
  { id: "b3", name: "Riyad Bank", shortName: "Riyad", code: "RIBL", color: "#0066b3", logo: "RB" },
  { id: "b4", name: "AlAhli Bank", shortName: "AlAhli", code: "NCB", color: "#003366", logo: "AA" },
  { id: "b5", name: "Bank Albilad", shortName: "Albilad", code: "ALBILAD", color: "#009966", logo: "BL" },
  { id: "b6", name: "Banque Saudi Fransi", shortName: "Saudi Fransi", code: "BSF", color: "#cc0000", logo: "SF" },
  { id: "b7", name: "Arab National Bank", shortName: "ANB", code: "ANB", color: "#0066cc", logo: "AN" },
  { id: "b8", name: "Bank AlJazira", shortName: "AlJazira", code: "BJAZ", color: "#ff6600", logo: "BJ" },
];

export const customers: Customer[] = [
  {
    id: "c1",
    name: "Abdullah Al-Saud",
    email: "abdullah.saud@email.com",
    phone: "+966 50 123 4567",
    nationalId: "1023456789",
    accountNumber: "SA03 8000 0000 6080 1016 7519",
    bankId: "b1",
    bankName: "Al Rajhi Bank",
    cifNumber: "CIF-100234",
    crNumber: "CR-1010234567",
    serialNumber: "SN-RJHI-000123",
    status: "active",
    createdAt: "2024-01-15T09:30:00Z",
    totalDocuments: 12,
    totalVerifications: 8,
    balance: 458000,
    address: "King Fahd Road, Olaya",
    city: "Riyadh",
  },
  {
    id: "c2",
    name: "Fatima Al-Qahtani",
    email: "fatima.qahtani@email.com",
    phone: "+966 55 987 6543",
    nationalId: "1098765432",
    accountNumber: "SA03 8000 0000 6080 2016 7519",
    bankId: "b2",
    bankName: "Alinma Bank",
    cifNumber: "CIF-200345",
    crNumber: "CR-2010234567",
    serialNumber: "SN-ALINMA-000456",
    status: "active",
    createdAt: "2024-02-20T14:15:00Z",
    totalDocuments: 8,
    totalVerifications: 5,
    balance: 127500,
    address: "Prince Sultan Road, Al Zahra",
    city: "Jeddah",
  },
  {
    id: "c3",
    name: "Mohammed Al-Otaibi",
    email: "mohammed.otaibi@email.com",
    phone: "+966 53 456 7890",
    nationalId: "1056789012",
    accountNumber: "SA03 8000 0000 6080 3016 7519",
    bankId: "b3",
    bankName: "Riyad Bank",
    cifNumber: "CIF-300456",
    crNumber: "CR-3010234567",
    serialNumber: "SN-RIBL-000789",
    status: "pending",
    createdAt: "2024-03-10T11:00:00Z",
    totalDocuments: 3,
    totalVerifications: 1,
    balance: 89000,
    address: "Al Khobar Corniche",
    city: "Al Khobar",
  },
  {
    id: "c4",
    name: "Noura Al-Dossari",
    email: "noura.dossari@email.com",
    phone: "+966 56 321 0987",
    nationalId: "1034567890",
    accountNumber: "SA03 8000 0000 6080 4016 7519",
    bankId: "b4",
    bankName: "AlAhli Bank",
    cifNumber: "CIF-400567",
    crNumber: "CR-4010234567",
    serialNumber: "SN-NCB-000234",
    status: "active",
    createdAt: "2024-01-28T08:45:00Z",
    totalDocuments: 15,
    totalVerifications: 12,
    balance: 920000,
    address: "King Abdulaziz Road, Al Malqa",
    city: "Riyadh",
  },
  {
    id: "c5",
    name: "Khalid Al-Harbi",
    email: "khalid.harbi@email.com",
    phone: "+966 50 789 0123",
    nationalId: "1078901234",
    accountNumber: "SA03 8000 0000 6080 5016 7519",
    bankId: "b5",
    bankName: "Bank Albilad",
    cifNumber: "CIF-500678",
    crNumber: "CR-5010234567",
    serialNumber: "SN-ALBILAD-000567",
    status: "inactive",
    createdAt: "2023-12-05T16:20:00Z",
    totalDocuments: 6,
    totalVerifications: 3,
    balance: 34000,
    address: "Al Salam District",
    city: "Dammam",
  },
  {
    id: "c6",
    name: "Sara Al-Subaie",
    email: "sara.subaie@email.com",
    phone: "+966 54 654 3210",
    nationalId: "1045678901",
    accountNumber: "SA03 8000 0000 6080 6016 7519",
    bankId: "b6",
    bankName: "Banque Saudi Fransi",
    cifNumber: "CIF-600789",
    crNumber: "CR-6010234567",
    serialNumber: "SN-BSF-000890",
    status: "active",
    createdAt: "2024-04-02T10:10:00Z",
    totalDocuments: 9,
    totalVerifications: 7,
    balance: 215000,
    address: "Al Olaya District",
    city: "Riyadh",
  },
  {
    id: "c7",
    name: "Abdulaziz Al-Mutairi",
    email: "abdulaziz.mutairi@email.com",
    phone: "+966 59 321 6547",
    nationalId: "1067890123",
    accountNumber: "SA03 8000 0000 6080 7016 7519",
    bankId: "b7",
    bankName: "Arab National Bank",
    cifNumber: "CIF-700890",
    crNumber: "CR-7010234567",
    serialNumber: "SN-ANB-000345",
    status: "active",
    createdAt: "2024-05-18T13:30:00Z",
    totalDocuments: 4,
    totalVerifications: 2,
    balance: 67000,
    address: "Al Nakheel District",
    city: "Jeddah",
  },
  {
    id: "c8",
    name: "Layla Al-Shehri",
    email: "layla.shehri@email.com",
    phone: "+966 50 147 2583",
    nationalId: "1012345678",
    accountNumber: "SA03 8000 0000 6080 8016 7519",
    bankId: "b8",
    bankName: "Bank AlJazira",
    cifNumber: "CIF-800901",
    crNumber: "CR-8010234567",
    serialNumber: "SN-BJAZ-000678",
    status: "pending",
    createdAt: "2024-06-01T09:00:00Z",
    totalDocuments: 2,
    totalVerifications: 0,
    balance: 12000,
    address: "Al Wurud District",
    city: "Riyadh",
  },
];

export const documents: Document[] = [
  { id: "d1", title: "Bank Statement - Jan 2024", type: "bank_statement", customerId: "c1", customerName: "Abdullah Al-Saud", bankName: "Al Rajhi Bank", status: "saved", format: "pdf", size: "245 KB", createdAt: "2024-01-31T10:00:00Z", updatedAt: "2024-02-01T09:00:00Z", createdBy: "Admin" },
  { id: "d2", title: "Verification Report - CIF", type: "verification", customerId: "c2", customerName: "Fatima Al-Qahtani", bankName: "Alinma Bank", status: "generated", format: "pdf", size: "180 KB", createdAt: "2024-02-25T14:30:00Z", updatedAt: "2024-02-25T14:30:00Z", createdBy: "Staff" },
  { id: "d3", title: "Customer Report - Q1", type: "report", customerId: "c4", customerName: "Noura Al-Dossari", bankName: "AlAhli Bank", status: "saved", format: "excel", size: "512 KB", createdAt: "2024-03-15T11:20:00Z", updatedAt: "2024-03-16T08:00:00Z", createdBy: "Admin" },
  { id: "d4", title: "Bank Statement - Feb 2024", type: "bank_statement", customerId: "c3", customerName: "Mohammed Al-Otaibi", bankName: "Riyad Bank", status: "draft", format: "pdf", size: "0 KB", createdAt: "2024-03-01T10:00:00Z", updatedAt: "2024-03-01T10:00:00Z", createdBy: "Staff" },
  { id: "d5", title: "Verification - CR Number", type: "verification", customerId: "c6", customerName: "Sara Al-Subaie", bankName: "Banque Saudi Fransi", status: "archived", format: "pdf", size: "320 KB", createdAt: "2024-04-05T16:00:00Z", updatedAt: "2024-04-10T09:00:00Z", createdBy: "Admin" },
  { id: "d6", title: "Account Contract", type: "contract", customerId: "c7", customerName: "Abdulaziz Al-Mutairi", bankName: "Arab National Bank", status: "saved", format: "pdf", size: "450 KB", createdAt: "2024-05-20T13:00:00Z", updatedAt: "2024-05-20T13:00:00Z", createdBy: "Staff" },
  { id: "d7", title: "Bank Statement - Mar 2024", type: "bank_statement", customerId: "c8", customerName: "Layla Al-Shehri", bankName: "Bank AlJazira", status: "generated", format: "pdf", size: "298 KB", createdAt: "2024-06-02T09:30:00Z", updatedAt: "2024-06-02T09:30:00Z", createdBy: "Admin" },
  { id: "d8", title: "Customer Data Export", type: "report", customerId: "c5", customerName: "Khalid Al-Harbi", bankName: "Bank Albilad", status: "archived", format: "excel", size: "1.2 MB", createdAt: "2024-04-15T15:00:00Z", updatedAt: "2024-04-20T10:00:00Z", createdBy: "Staff" },
];

export const verifications: VerificationRecord[] = [
  { id: "v1", customerId: "c1", customerName: "Abdullah Al-Saud", bankName: "Al Rajhi Bank", verificationType: "reference", verificationNumber: "REF-RJHI-2024-001234", status: "verified", result: "Reference number confirmed in bank system", verifiedAt: "2024-06-20T10:30:00Z", verifiedBy: "Admin" },
  { id: "v2", customerId: "c2", customerName: "Fatima Al-Qahtani", bankName: "Alinma Bank", verificationType: "cif", verificationNumber: "CIF-200345", status: "verified", result: "CIF number valid and active", verifiedAt: "2024-06-19T14:15:00Z", verifiedBy: "Staff" },
  { id: "v3", customerId: "c3", customerName: "Mohammed Al-Otaibi", bankName: "Riyad Bank", verificationType: "cr", verificationNumber: "CR-3010234567", status: "pending", result: "Awaiting bank response", verifiedAt: "2024-06-22T09:00:00Z", verifiedBy: "Staff" },
  { id: "v4", customerId: "c4", customerName: "Noura Al-Dossari", bankName: "AlAhli Bank", verificationType: "serial", verificationNumber: "SN-NCB-000234", status: "verified", result: "Serial number matches bank records", verifiedAt: "2024-06-21T11:45:00Z", verifiedBy: "Admin" },
  { id: "v5", customerId: "c6", customerName: "Sara Al-Subaie", bankName: "Banque Saudi Fransi", verificationType: "reference", verificationNumber: "REF-BSF-2024-005678", status: "failed", result: "Reference number not found in bank system", verifiedAt: "2024-06-18T16:20:00Z", verifiedBy: "Staff" },
  { id: "v6", customerId: "c7", customerName: "Abdulaziz Al-Mutairi", bankName: "Arab National Bank", verificationType: "cif", verificationNumber: "CIF-700890", status: "verified", result: "CIF number valid and active", verifiedAt: "2024-06-22T08:30:00Z", verifiedBy: "Admin" },
];

export const activityLogs: ActivityLog[] = [
  { id: "a1", userId: "u1", userName: "Admin User", action: "LOGIN", module: "Auth", description: "User logged in successfully", timestamp: "2024-06-22T08:00:00Z", ipAddress: "192.168.1.10" },
  { id: "a2", userId: "u1", userName: "Admin User", action: "CREATE", module: "Customers", description: "Added new customer: Layla Al-Shehri", timestamp: "2024-06-22T09:15:00Z", ipAddress: "192.168.1.10" },
  { id: "a3", userId: "u2", userName: "Staff User", action: "VERIFY", module: "Verification", description: "Verified CIF for Fatima Al-Qahtani", timestamp: "2024-06-22T14:15:00Z", ipAddress: "192.168.1.25" },
  { id: "a4", userId: "u1", userName: "Admin User", action: "GENERATE", module: "PDF", description: "Generated bank statement PDF for Abdullah Al-Saud", timestamp: "2024-06-22T10:30:00Z", ipAddress: "192.168.1.10" },
  { id: "a5", userId: "u2", userName: "Staff User", action: "EXPORT", module: "Excel", description: "Exported customer data to Excel", timestamp: "2024-06-21T15:00:00Z", ipAddress: "192.168.1.25" },
  { id: "a6", userId: "u1", userName: "Admin User", action: "ARCHIVE", module: "Documents", description: "Archived document: Verification - CR Number", timestamp: "2024-06-21T11:00:00Z", ipAddress: "192.168.1.10" },
  { id: "a7", userId: "u2", userName: "Staff User", action: "LOGIN", module: "Auth", description: "User logged in successfully", timestamp: "2024-06-21T08:30:00Z", ipAddress: "192.168.1.25" },
  { id: "a8", userId: "u1", userName: "Admin User", action: "UPDATE", module: "Customers", description: "Updated customer: Noura Al-Dossari", timestamp: "2024-06-20T13:45:00Z", ipAddress: "192.168.1.10" },
  { id: "a9", userId: "u2", userName: "Staff User", action: "DELETE", module: "Documents", description: "Deleted document: Old Report Q4", timestamp: "2024-06-20T10:20:00Z", ipAddress: "192.168.1.25" },
  { id: "a10", userId: "u1", userName: "Admin User", action: "LOGOUT", module: "Auth", description: "User logged out", timestamp: "2024-06-20T17:00:00Z", ipAddress: "192.168.1.10" },
];

export const users: User[] = [
  { id: "u1", name: "Admin User", email: "admin@bankhub.sa", role: "admin", status: "active", lastLogin: "2024-06-22T08:00:00Z", avatar: "AU", permissions: ["all"] },
  { id: "u2", name: "Staff User", email: "staff@bankhub.sa", role: "staff", status: "active", lastLogin: "2024-06-21T08:30:00Z", avatar: "SU", permissions: ["customers", "documents", "verification", "pdf", "excel"] },
  { id: "u3", name: "Viewer User", email: "viewer@bankhub.sa", role: "viewer", status: "active", lastLogin: "2024-06-20T09:00:00Z", avatar: "VU", permissions: ["dashboard", "customers_view", "documents_view"] },
  { id: "u4", name: "Ahmed Al-Ghamdi", email: "ahmed@bankhub.sa", role: "staff", status: "inactive", lastLogin: "2024-06-15T10:00:00Z", avatar: "AG", permissions: ["customers", "documents"] },
  { id: "u5", name: "Huda Al-Zahrani", email: "huda@bankhub.sa", role: "staff", status: "suspended", lastLogin: "2024-06-10T14:00:00Z", avatar: "HZ", permissions: ["customers"] },
];

export const dashboardStats = {
  totalCustomers: customers.length,
  totalDocuments: documents.length,
  totalVerifications: verifications.length,
  verifiedCount: verifications.filter((v) => v.status === "verified").length,
  pendingCount: verifications.filter((v) => v.status === "pending").length,
  failedCount: verifications.filter((v) => v.status === "failed").length,
  activeCustomers: customers.filter((c) => c.status === "active").length,
  pendingCustomers: customers.filter((c) => c.status === "pending").length,
};

export const monthlyData = [
  { month: "Jan", customers: 12, documents: 25, verifications: 18 },
  { month: "Feb", customers: 19, documents: 32, verifications: 24 },
  { month: "Mar", customers: 15, documents: 28, verifications: 20 },
  { month: "Apr", customers: 22, documents: 40, verifications: 30 },
  { month: "May", customers: 28, documents: 45, verifications: 35 },
  { month: "Jun", customers: 35, documents: 52, verifications: 42 },
];

export const bankDistribution = [
  { name: "Al Rajhi", value: 32, color: "#1a5ca8" },
  { name: "Alinma", value: 18, color: "#7b2d8e" },
  { name: "Riyad", value: 15, color: "#0066b3" },
  { name: "AlAhli", value: 12, color: "#003366" },
  { name: "Albilad", value: 8, color: "#009966" },
  { name: "Others", value: 15, color: "#6366f1" },
];
