import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AdminSidebar } from './components/AdminSidebar';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutUsPage } from './pages/AboutUsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { HomePage } from './pages/HomePage';
import { ReportsPage } from './pages/ReportsPage';
import { SubmitComplaintPage } from './pages/SubmitComplaintPage';
import { TrackComplaintPage } from './pages/TrackComplaintPage';
import {
  applyComplaintUpdate,
  createComplaintRecord,
  loadAdminSession,
  loadComplaints,
  resetComplaintsToSample,
  saveAdminSession,
  saveComplaints,
} from './services/complaintService';
import type {
  AdminUser,
  Complaint,
  ComplaintStatus,
  NewComplaintInput,
  PageRoute,
} from './types/complaint';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'submit',
  'track',
  'admin-login',
  'admin-dashboard',
  'reports',
  'about',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  if (VALID_ROUTES.includes(hash)) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [complaints, setComplaints] = useState<Complaint[]>(() => loadComplaints());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => loadAdminSession());
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const initial = getInitialRoute();
    const session = loadAdminSession();
    if (initial === 'admin-dashboard' && !session) {
      return 'admin-login';
    }
    return initial;
  });
  const [trackSearchId, setTrackSearchId] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync URL hash for convenient back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialRoute();
      if (next === 'admin-dashboard' && !adminUser) {
        setCurrentPage('admin-login');
      } else {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [adminUser]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = useCallback(
    (page: PageRoute) => {
      const target =
        page === 'admin-dashboard' && !adminUser ? 'admin-login' : page;
      setCurrentPage(target);
      window.location.hash = target;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [adminUser]
  );

  const handleTrackById = useCallback((id: string) => {
    setTrackSearchId(id);
    setCurrentPage('track');
    window.location.hash = 'track';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearInitialTrackId = useCallback(() => {
    setTrackSearchId('');
  }, []);

  const handleSubmitComplaint = useCallback(
    (input: NewComplaintInput): Complaint => {
      const newRecord = createComplaintRecord(complaints, input);
      const updatedList = [newRecord, ...complaints];
      setComplaints(updatedList);
      saveComplaints(updatedList);
      showToast(`Complaint ${newRecord.id} submitted successfully.`);
      return newRecord;
    },
    [complaints, showToast]
  );

  const handleUpdateComplaint = useCallback(
    (id: string, status: ComplaintStatus, adminResponse: string) => {
      const updatedList = complaints.map((item) =>
        item.id === id ? applyComplaintUpdate(item, status, adminResponse) : item
      );
      setComplaints(updatedList);
      saveComplaints(updatedList);
      showToast(`Updated ${id} to ${status}.`);
    },
    [complaints, showToast]
  );

  const handleDeleteComplaint = useCallback(
    (id: string) => {
      const updatedList = complaints.filter((item) => item.id !== id);
      setComplaints(updatedList);
      saveComplaints(updatedList);
      showToast(`Deleted complaint ${id}.`);
    },
    [complaints, showToast]
  );

  const handleResetSampleData = useCallback(() => {
    const sample = resetComplaintsToSample();
    setComplaints(sample);
    showToast('Sample demonstration data restored.');
  }, [showToast]);

  const handleLogin = useCallback(
    (user: AdminUser) => {
      setAdminUser(user);
      saveAdminSession(user);
      setCurrentPage('admin-dashboard');
      window.location.hash = 'admin-dashboard';
      showToast(`Welcome back, ${user.name}.`);
    },
    [showToast]
  );

  const handleLogout = useCallback(() => {
    setAdminUser(null);
    saveAdminSession(null);
    setCurrentPage('home');
    window.location.hash = 'home';
    showToast('Signed out of the admin portal.');
  }, [showToast]);

  const pendingCount = complaints.filter((c) => c.status === 'Pending').length;
  const showAdminSidebar =
    Boolean(adminUser) &&
    (currentPage === 'admin-dashboard' || currentPage === 'reports');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {showAdminSidebar && adminUser ? (
        <div className="flex flex-1 min-h-screen">
          <AdminSidebar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            adminUser={adminUser}
            onLogout={handleLogout}
            pendingCount={pendingCount}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />
          <main className="flex-1 min-w-0">
            {currentPage === 'admin-dashboard' ? (
              <AdminDashboardPage
                complaints={complaints}
                onUpdateComplaint={handleUpdateComplaint}
                onDeleteComplaint={handleDeleteComplaint}
                onResetSampleData={handleResetSampleData}
                onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
              />
            ) : (
              <ReportsPage
                complaints={complaints}
                isAdminShell
                onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
              />
            )}
          </main>
        </div>
      ) : (
        <>
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            adminUser={adminUser}
          />
          <main className="flex-1">
            {currentPage === 'home' && (
              <HomePage
                complaints={complaints}
                onNavigate={handleNavigate}
                onTrackById={handleTrackById}
              />
            )}
            {currentPage === 'submit' && (
              <SubmitComplaintPage
                onSubmitComplaint={handleSubmitComplaint}
                onTrackById={handleTrackById}
              />
            )}
            {currentPage === 'track' && (
              <TrackComplaintPage
                complaints={complaints}
                initialSearchId={trackSearchId}
                onClearInitialId={handleClearInitialTrackId}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'admin-login' && (
              <AdminLoginPage onLogin={handleLogin} onNavigate={handleNavigate} />
            )}
            {currentPage === 'reports' && (
              <ReportsPage complaints={complaints} isAdminShell={false} />
            )}
            {currentPage === 'about' && <AboutUsPage onNavigate={handleNavigate} />}
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      )}

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white text-sm px-4 py-3 rounded-lg shadow-lg max-w-sm no-print"
        >
          <CheckCircle2
            className="w-4 h-4 text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="ml-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
