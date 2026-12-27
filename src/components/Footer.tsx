import type { PageRoute } from '../types/complaint';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              Smart Complaint Management System
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Campus Grievance Redressal & Student Support Portal
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('submit')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Submit Complaint
            </button>
            <button
              type="button"
              onClick={() => onNavigate('track')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Track Complaint
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Reports
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              About Us
            </button>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Smart Complaint Management System. All rights reserved.</p>
          <p>Student Helpdesk: support@campus.edu</p>
        </div>
      </div>
    </footer>
  );
}
