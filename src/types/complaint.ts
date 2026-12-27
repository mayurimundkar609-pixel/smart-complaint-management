export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export type ComplaintCategory =
  | 'Academics'
  | 'Hostel'
  | 'Library'
  | 'IT & Wi-Fi'
  | 'Infrastructure'
  | 'Transport'
  | 'Canteen'
  | 'Administration';

export type ComplaintPriority = 'Low' | 'Medium' | 'High';

export interface Complaint {
  id: string;
  studentName: string;
  email: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  location?: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  adminResponse: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface NewComplaintInput {
  studentName: string;
  email: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  location?: string;
  priority: ComplaintPriority;
}

export type PageRoute =
  | 'home'
  | 'submit'
  | 'track'
  | 'admin-login'
  | 'admin-dashboard'
  | 'reports'
  | 'about';

export interface AdminUser {
  name: string;
  email: string;
  role: string;
  loggedInAt: string;
}

export const COMPLAINT_CATEGORIES: ComplaintCategory[] = [
  'Academics',
  'Hostel',
  'Library',
  'IT & Wi-Fi',
  'Infrastructure',
  'Transport',
  'Canteen',
  'Administration',
];

export const COMPLAINT_STATUSES: ComplaintStatus[] = [
  'Pending',
  'In Progress',
  'Resolved',
];
