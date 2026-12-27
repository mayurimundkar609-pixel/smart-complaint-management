import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  LoaderCircle,
  MessageSquareText,
  Search,
} from 'lucide-react';
import { PriorityText, StatusIndicator } from '../components/StatusIndicator';
import { formatDateTime, formatShortDate } from '../services/complaintService';
import type { Complaint, PageRoute } from '../types/complaint';

interface TrackComplaintPageProps {
  complaints: Complaint[];
  initialSearchId: string;
  onClearInitialId: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function TrackComplaintPage({
  complaints,
  initialSearchId,
  onClearInitialId,
  onNavigate,
}: TrackComplaintPageProps) {
  const [queryId, setQueryId] = useState(initialSearchId);
  const [activeQuery, setActiveQuery] = useState(initialSearchId);
  const [hasSearched, setHasSearched] = useState(Boolean(initialSearchId));

  useEffect(() => {
    if (initialSearchId) {
      setQueryId(initialSearchId);
      setActiveQuery(initialSearchId);
      setHasSearched(true);
      onClearInitialId();
    }
  }, [initialSearchId, onClearInitialId]);

  const matchedComplaint = activeQuery
    ? complaints.find(
        (item) => item.id.toUpperCase() === activeQuery.trim().toUpperCase()
      )
    : undefined;

  const sampleIds = complaints.slice(0, 4);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    setActiveQuery(queryId.trim());
    setHasSearched(true);
  };

  const handleSelectSample = (id: string) => {
    setQueryId(id);
    setActiveQuery(id);
    setHasSearched(true);
  };

  const stepIndex = matchedComplaint
    ? matchedComplaint.status === 'Pending'
      ? 1
      : matchedComplaint.status === 'In Progress'
        ? 2
        : 3
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          Track Complaint Status
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Enter your unique Complaint ID to view current progress, department details,
          and official administrative remarks.
        </p>
      </div>

      {/* Search Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Complaint ID"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Enter Complaint ID (e.g. CMP-2026-1042)"
              className="w-full pl-10 pr-4 py-3 text-sm font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            Track Complaint
          </button>
        </form>

        {/* Quick Sample IDs */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 mr-1">Try sample IDs:</span>
          {sampleIds.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleSelectSample(sample.id)}
              className="font-mono text-blue-700 hover:underline px-2 py-1 rounded bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              {sample.id}
            </button>
          ))}
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-8">
        {!hasSearched && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <Search
              className="w-8 h-8 text-slate-400 mx-auto mb-3"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Ready to look up a complaint
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Paste your Complaint ID above or pick one of the recent sample IDs.
            </p>
          </div>
        )}

        {hasSearched && !matchedComplaint && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              No complaint found for &ldquo;{activeQuery || 'empty ID'}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Double-check the spelling and year prefix (for example{' '}
              <span className="font-mono text-slate-800">CMP-2026-1042</span>), or submit
              a new complaint if you have not lodged one yet.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('submit')}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Submit New Complaint
            </button>
          </div>
        )}

        {matchedComplaint && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {/* Header Summary */}
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                  {matchedComplaint.id}
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {matchedComplaint.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  <span>{matchedComplaint.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Submitted {formatShortDate(matchedComplaint.createdAt)}</span>
                  <span aria-hidden="true">·</span>
                  <PriorityText priority={matchedComplaint.priority} />
                </div>
              </div>
              <div className="shrink-0">
                <StatusIndicator status={matchedComplaint.status} />
              </div>
            </div>

            {/* 3-Step Resolution Progress */}
            <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-4">
                Resolution Progress
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <Clock
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      stepIndex >= 1 ? 'text-blue-700' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Submitted</p>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {formatDateTime(matchedComplaint.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LoaderCircle
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      stepIndex >= 2 ? 'text-blue-700' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        stepIndex >= 2 ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      In Progress
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {stepIndex >= 2
                        ? 'Reviewed by department'
                        : 'Pending initial review'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      stepIndex >= 3 ? 'text-emerald-700' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        stepIndex >= 3 ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      Resolved
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {matchedComplaint.resolvedAt
                        ? formatDateTime(matchedComplaint.resolvedAt)
                        : 'Not yet closed'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Complaint Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-slate-100 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Submitted By</p>
                  <p className="mt-1 font-medium text-slate-900">
                    {matchedComplaint.studentName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Contact Email</p>
                  <p className="mt-1 font-medium text-slate-900 break-all">
                    {matchedComplaint.email}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="mt-1 font-medium text-slate-900">
                    {matchedComplaint.location || 'Not specified'}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">
                  Complaint Description
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {matchedComplaint.description}
                </p>
              </div>

              {/* Official Admin Response */}
              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquareText
                    className="w-4 h-4 text-blue-700"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-slate-900">
                    Official Admin Response
                  </h3>
                </div>
                {matchedComplaint.adminResponse ? (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {matchedComplaint.adminResponse}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 tabular-nums">
                      Last updated {formatDateTime(matchedComplaint.updatedAt)}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
                    No administrative response has been posted yet. Check back after
                    department review.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
