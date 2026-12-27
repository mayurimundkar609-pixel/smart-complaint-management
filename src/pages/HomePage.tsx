import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { Complaint, PageRoute } from '../types/complaint';
import { COMPLAINT_CATEGORIES } from '../types/complaint';

interface HomePageProps {
  complaints: Complaint[];
  onNavigate: (page: PageRoute) => void;
  onTrackById: (id: string) => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/campus_hero_building_1798363346523.jpg';

export function HomePage({ complaints, onNavigate, onTrackById }: HomePageProps) {
  const [quickId, setQuickId] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const totalCount = complaints.length;
  const pendingCount = complaints.filter((c) => c.status === 'Pending').length;
  const inProgressCount = complaints.filter((c) => c.status === 'In Progress').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  const handleQuickTrack = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = quickId.trim();
    if (!trimmed) {
      onNavigate('track');
      return;
    }
    onTrackById(trimmed);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section: Balanced 2-Column Split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                Campus Student Services Portal
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                Smart Complaint Management System
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                A transparent digital platform for students to report academic,
                hostel, IT, and campus facility issues—and track every resolution
                from submission to official response.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('submit')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Submit a Complaint
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('track')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Track Complaint ID
                </button>
              </div>

              {/* Quick Lookup Bar */}
              <form
                onSubmit={handleQuickTrack}
                className="mt-8 pt-6 border-t border-slate-100 max-w-md"
              >
                <label
                  htmlFor="home-quick-track"
                  className="block text-xs font-medium text-slate-600 mb-2"
                >
                  Already have a Complaint ID?
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="home-quick-track"
                      type="text"
                      value={quickId}
                      onChange={(e) => setQuickId(e.target.value)}
                      placeholder="e.g. CMP-2026-1042"
                      className="w-full pl-9 pr-3 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Lookup
                  </button>
                </div>
              </form>
            </div>

            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-blue-50">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Modern university academic building and courtyard under a clear blue sky"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 to-slate-100">
                    <Building2
                      className="w-14 h-14 text-blue-700 mb-3"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-semibold text-slate-900">
                      Campus Grievance Portal
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-xs">
                      Centralized reporting and resolution tracking for students and staff.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Live KPI Row */}
      <section
        aria-label="Live complaint statistics"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-600">Total Complaints</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {totalCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">All recorded submissions</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-600">Pending Review</p>
            <p className="mt-2 font-display text-3xl font-bold text-amber-700 tabular-nums">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Awaiting department action</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-600">In Progress</p>
            <p className="mt-2 font-display text-3xl font-bold text-blue-700 tabular-nums">
              {inProgressCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Actively being resolved</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-600">Resolved Cases</p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-700 tabular-nums">
              {resolvedCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Completed with response</p>
          </div>
        </div>
      </section>

      {/* How It Works: 3 Editorial Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            How the resolution process works
          </h2>
          <p className="mt-2 text-slate-600">
            Every grievance follows a clear three-stage lifecycle so students never
            wonder where their request stands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              01. Submit your issue
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Choose the relevant campus category, describe the problem clearly, and
              receive an automatically generated unique Complaint ID immediately.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              02. Department review
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Administrators review incoming reports in the dashboard, update progress
              from Pending to In Progress, and coordinate with campus staff.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              03. Track official response
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Enter your Complaint ID at any time to read official remarks, check the
              timestamped status timeline, and confirm final resolution.
            </p>
          </div>
        </div>
      </section>

      {/* Supported Categories & Admin Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Campus departments covered
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
              Submit complaints directly under the category that best matches your
              concern so the right office can respond quickly.
            </p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4">
              {COMPLAINT_CATEGORIES.map((category) => {
                const count = complaints.filter((c) => c.category === category).length;
                return (
                  <div
                    key={category}
                    className="py-2 border-b border-slate-100 flex items-baseline justify-between gap-2"
                  >
                    <span className="text-sm font-medium text-slate-800 truncate">
                      {category}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              For campus administrators
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Sign in to the Admin Dashboard to filter complaints, update resolution
              statuses, write official student responses, and export analytics reports.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admin-login')}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Open Admin Portal
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
