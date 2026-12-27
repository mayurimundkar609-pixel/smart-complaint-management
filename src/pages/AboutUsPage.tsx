import { useState } from 'react';
import { Building2, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type { PageRoute } from '../types/complaint';

interface AboutUsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const SUPPORT_IMAGE_SRC = '/src/assets/images/campus_support_desk_1798363346968.jpg';

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-sm font-medium text-blue-700 mb-2">About the Portal</p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Built to make campus problem resolution simple and accountable
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            The Smart Complaint Management System centralizes student grievances across
            academics, hostels, IT infrastructure, library services, transport, and
            campus administration. Instead of paper forms or scattered emails, every
            report receives a permanent tracking ID and clear status ownership.
          </p>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Administrators can filter open cases, update progress across three clear
            stages, post official student-facing responses, and export department-level
            reports for institutional review.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('submit')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Submit a Complaint
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              View Reports
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-72 sm:h-96 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-blue-50">
            {!imgError ? (
              <img
                src={SUPPORT_IMAGE_SRC}
                alt="Bright modern college student services help desk with royal blue seating"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 to-slate-100">
                <Building2 className="w-12 h-12 text-blue-700 mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-slate-900">
                  Student Services Desk
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core Commitments */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <CheckCircle2 className="w-5 h-5 text-blue-700 mb-3" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Transparent Tracking
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Every submitted complaint receives an immediate unique ID so students can
            verify progress and read responses directly.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <CheckCircle2 className="w-5 h-5 text-blue-700 mb-3" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Structured Accountability
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Department heads manage status transitions from Pending to In Progress and
            Resolved with timestamped written notes.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <CheckCircle2 className="w-5 h-5 text-blue-700 mb-3" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Cloud Database Ready
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Built with a clean modular service layer that runs immediately in browser
            storage and is structured for seamless Firebase Firestore integration.
          </p>
        </div>
      </section>

      {/* Contact Directory */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Student Grievance Cell Contact
        </h2>
        <p className="mt-2 text-sm text-slate-600 max-w-xl">
          For urgent campus safety issues or follow-ups on resolved tickets, reach out
          to the Student Services Helpdesk during working hours (Mon–Fri, 9:00 AM – 5:00 PM).
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-900">Office Location</p>
              <p className="text-slate-600 mt-1">
                Administration Block, Ground Floor
                <br />
                Room 104, Student Services Desk
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-900">Email Support</p>
              <p className="text-slate-600 mt-1">support@campus.edu</p>
              <p className="text-slate-600">grievance.cell@campus.edu</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-900">Helpdesk Line</p>
              <p className="text-slate-600 mt-1 font-mono tabular-nums">
                +1 (555) 234-8900
              </p>
              <p className="text-slate-500 text-xs mt-0.5">Extension 214</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
