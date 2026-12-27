import { SAMPLE_COMPLAINTS } from '../data/sampleComplaints';
import type {
  AdminUser,
  Complaint,
  ComplaintStatus,
  NewComplaintInput,
} from '../types/complaint';

/**
 * Storage keys for local browser persistence.
 *
 * NOTE ON FIREBASE FIRESTORE INTEGRATION:
 * This service layer intentionally isolates all read/write operations so you can
 * later replace `localStorage` with Firebase Firestore without changing your UI components:
 *
 *   Collection path: `complaints/{complaintId}`
 *   Document fields: id, studentName, email, category, title, description,
 *                    location, priority, status, adminResponse, createdAt, updatedAt, resolvedAt
 *
 * Example replacement once Firebase is configured:
 *   - loadComplaints()   -> getDocs(query(collection(db, 'complaints'), orderBy('createdAt', 'desc')))
 *   - createComplaint()  -> setDoc(doc(db, 'complaints', newComplaint.id), newComplaint)
 *   - findById(id)       -> getDoc(doc(db, 'complaints', id))
 *   - updateComplaint()  -> updateDoc(doc(db, 'complaints', id), { status, adminResponse, updatedAt })
 *   - removeComplaint()  -> deleteDoc(doc(db, 'complaints', id))
 */

const COMPLAINTS_STORAGE_KEY = 'scms_complaints_v1';
const ADMIN_SESSION_KEY = 'scms_admin_session_v1';

/**
 * Generates a unique, human-readable Complaint ID (example: CMP-2026-4821).
 */
export function generateComplaintId(existingComplaints: Complaint[]): string {
  const year = new Date().getFullYear();
  const existingIds = new Set(existingComplaints.map((item) => item.id));

  // Try sequential-looking random 4-digit codes first for readability.
  let maxNumber = 1042;
  for (const item of existingComplaints) {
    const match = item.id.match(/CMP-\d{4}-(\d+)/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (!Number.isNaN(parsed) && parsed > maxNumber) {
        maxNumber = parsed;
      }
    }
  }

  let candidate = `CMP-${year}-${maxNumber + 1}`;
  while (existingIds.has(candidate)) {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    candidate = `CMP-${year}-${randomSuffix}`;
  }
  return candidate;
}

export function loadComplaints(): Complaint[] {
  try {
    const raw = localStorage.getItem(COMPLAINTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(COMPLAINTS_STORAGE_KEY, JSON.stringify(SAMPLE_COMPLAINTS));
      return [...SAMPLE_COMPLAINTS];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...SAMPLE_COMPLAINTS];
    }
    return parsed as Complaint[];
  } catch {
    return [...SAMPLE_COMPLAINTS];
  }
}

export function saveComplaints(complaints: Complaint[]): void {
  try {
    localStorage.setItem(COMPLAINTS_STORAGE_KEY, JSON.stringify(complaints));
  } catch {
    // Ignore storage quota errors gracefully in restricted browsing modes.
  }
}

export function createComplaintRecord(
  existing: Complaint[],
  input: NewComplaintInput
): Complaint {
  const now = new Date().toISOString();
  return {
    id: generateComplaintId(existing),
    studentName: input.studentName.trim(),
    email: input.email.trim().toLowerCase(),
    category: input.category,
    title: input.title.trim(),
    description: input.description.trim(),
    location: input.location?.trim() || '',
    priority: input.priority,
    status: 'Pending',
    adminResponse: '',
    createdAt: now,
    updatedAt: now,
  };
}

export function applyComplaintUpdate(
  complaint: Complaint,
  status: ComplaintStatus,
  adminResponse: string
): Complaint {
  const now = new Date().toISOString();
  return {
    ...complaint,
    status,
    adminResponse: adminResponse.trim(),
    updatedAt: now,
    resolvedAt:
      status === 'Resolved'
        ? complaint.resolvedAt || now
        : undefined,
  };
}

export function resetComplaintsToSample(): Complaint[] {
  saveComplaints(SAMPLE_COMPLAINTS);
  return [...SAMPLE_COMPLAINTS];
}

export function loadAdminSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export function saveAdminSession(user: AdminUser | null): void {
  try {
    if (!user) {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } else {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
    }
  } catch {
    // Ignore storage errors.
  }
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function exportComplaintsToCsv(complaints: Complaint[]): void {
  const headers = [
    'Complaint ID',
    'Student Name',
    'Email',
    'Category',
    'Title',
    'Location',
    'Priority',
    'Status',
    'Created Date',
    'Last Updated',
    'Admin Response',
  ];

  const escapeCsv = (value: string) => {
    const safe = value.replace(/"/g, '""');
    return `"${safe}"`;
  };

  const rows = complaints.map((c) => [
    escapeCsv(c.id),
    escapeCsv(c.studentName),
    escapeCsv(c.email),
    escapeCsv(c.category),
    escapeCsv(c.title),
    escapeCsv(c.location || ''),
    escapeCsv(c.priority),
    escapeCsv(c.status),
    escapeCsv(formatShortDate(c.createdAt)),
    escapeCsv(formatShortDate(c.updatedAt)),
    escapeCsv(c.adminResponse),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `smart-complaints-report-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
