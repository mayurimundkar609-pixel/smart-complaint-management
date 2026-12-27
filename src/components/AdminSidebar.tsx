import {
  BarChart3,
  FilePlus2,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Search,
  X,
} from 'lucide-react';
import type { AdminUser, PageRoute } from '../types/complaint';

interface AdminSidebarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  adminUser: AdminUser;
  onLogout: () => void;
  pendingCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  currentPage,
  onNavigate,
  adminUser,
  onLogout,
  pendingCount,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const handleSelect = (page: PageRoute) => {
    onCloseMobile();
    onNavigate(page);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Workspace Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-base font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          Smart Complaint
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Workspace Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div>
          <p className="px-3 mb-2 text-xs font-medium text-slate-500">
            Administration
          </p>
          <nav className="space-y-1" aria-label="Admin workspace">
            <button
              type="button"
              onClick={() => handleSelect('admin-dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'admin-dashboard'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <LayoutDashboard className="w-4 h-4 shrink-0" aria-hidden="true" />
                Dashboard
              </span>
              {pendingCount > 0 && (
                <span className="text-xs font-mono tabular-nums text-amber-700 font-semibold">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSelect('reports')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                currentPage === 'reports'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
              Reports & Analytics
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <p className="px-3 mb-2 text-xs font-medium text-slate-500">
            Student Portal
          </p>
          <nav className="space-y-1" aria-label="Student portal links">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSelect('submit')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              Submit Complaint
            </button>
            <button
              type="button"
              onClick={() => handleSelect('track')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              Track Complaint
            </button>
            <button
              type="button"
              onClick={() => handleSelect('about')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              About Us
            </button>
          </nav>
        </div>
      </div>

      {/* Signed-in Admin Account Footer */}
      <div className="p-4 border-t border-slate-200 shrink-0">
        <div className="mb-3 px-1">
          <p className="text-sm font-semibold text-slate-900 truncate">
            {adminUser.name}
          </p>
          <p className="text-xs text-slate-500 truncate">{adminUser.email}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onLogout();
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0 no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
