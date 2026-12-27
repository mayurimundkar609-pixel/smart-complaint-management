import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Menu,
  MessageSquareText,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { PriorityText, StatusIndicator } from '../components/StatusIndicator';
import { formatDateTime, formatShortDate } from '../services/complaintService';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  type Complaint,
  type ComplaintCategory,
  type ComplaintStatus,
} from '../types/complaint';

interface AdminDashboardPageProps {
  complaints: Complaint[];
  onUpdateComplaint: (id: string, status: ComplaintStatus, adminResponse: string) => void;
  onDeleteComplaint: (id: string) => void;
  onResetSampleData: () => void;
  onOpenMobileSidebar: () => void;
}

const STATUS_COLORS: Record<ComplaintStatus, string> = {
  Pending: '#D97706',
  'In Progress': '#1D4ED8',
  Resolved: '#059669',
};

export function AdminDashboardPage({
  complaints,
  onUpdateComplaint,
  onDeleteComplaint,
  onResetSampleData,
  onOpenMobileSidebar,
}: AdminDashboardPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ComplaintStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ComplaintCategory>('All');
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<ComplaintStatus>('Pending');
  const [draftResponse, setDraftResponse] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const selectedComplaint = complaints.find((c) => c.id === selectedComplaintId) || null;

  const stats = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === 'Pending').length;
    const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    return { total, pending, inProgress, resolved };
  }, [complaints]);

  const categoryChartData = useMemo(() => {
    return COMPLAINT_CATEGORIES.map((category) => ({
      category: category === 'Administration' ? 'Admin' : category === 'Infrastructure' ? 'Infra' : category,
      fullCategory: category,
      count: complaints.filter((c) => c.category === category).length,
    }));
  }, [complaints]);

  const statusChartData = useMemo(() => {
    return [
      { name: 'Pending', value: stats.pending, color: STATUS_COLORS.Pending },
      { name: 'In Progress', value: stats.inProgress, color: STATUS_COLORS['In Progress'] },
      { name: 'Resolved', value: stats.resolved, color: STATUS_COLORS.Resolved },
    ].filter((item) => item.value > 0);
  }, [stats]);

  const filteredComplaints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return complaints
      .filter((c) => (statusFilter === 'All' ? true : c.status === statusFilter))
      .filter((c) => (categoryFilter === 'All' ? true : c.category === categoryFilter))
      .filter((c) => {
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.studentName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
        );
      })
      .sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [complaints, statusFilter, categoryFilter, searchQuery]);

  const handleOpenDrawer = (complaint: Complaint) => {
    setSelectedComplaintId(complaint.id);
    setDraftStatus(complaint.status);
    setDraftResponse(complaint.adminResponse);
    setConfirmDelete(false);
  };

  const handleCloseDrawer = () => {
    setSelectedComplaintId(null);
    setConfirmDelete(false);
  };

  const handleSaveUpdate = () => {
    if (!selectedComplaint) return;
    onUpdateComplaint(selectedComplaint.id, draftStatus, draftResponse);
    setSelectedComplaintId(null);
  };

  const handleDelete = () => {
    if (!selectedComplaint) return;
    onDeleteComplaint(selectedComplaint.id);
    setSelectedComplaintId(null);
    setConfirmDelete(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Workspace Header */}
      <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={onOpenMobileSidebar}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold text-slate-900 truncate">
              Admin Dashboard
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetSampleData}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset Sample Data
        </button>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* 4 Live KPI Cards */}
        <section
          aria-label="Complaint summary metrics"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Total Complaints</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Pending</p>
            <p className="mt-2 font-display text-3xl font-bold text-amber-700 tabular-nums">
              {stats.pending}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">In Progress</p>
            <p className="mt-2 font-display text-3xl font-bold text-blue-700 tabular-nums">
              {stats.inProgress}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Resolved</p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-700 tabular-nums">
              {stats.resolved}
            </p>
          </div>
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <div className="mb-4">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Complaints by Category
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Distribution of submitted grievances across campus departments
              </p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryChartData}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="category"
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#EFF6FF' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [value, 'Complaints']}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.fullCategory ?? ''
                    }
                  />
                  <Bar
                    dataKey="count"
                    fill="#1D4ED8"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col">
            <div className="mb-2">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Status Breakdown
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Current case distribution</p>
            </div>
            <div className="h-52 w-full">
              {statusChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={2}
                    >
                      {statusChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#CBD5E1',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">
                  No complaints to display
                </div>
              )}
            </div>

            <div className="mt-auto pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xs text-amber-700 font-medium">Pending</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {stats.total ? Math.round((stats.pending / stats.total) * 100) : 0}%
                </p>
              </div>
              <div>
                <p className="text-xs text-blue-700 font-medium">In Progress</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {stats.total ? Math.round((stats.inProgress / stats.total) * 100) : 0}%
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-700 font-medium">Resolved</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {stats.total ? Math.round((stats.resolved / stats.total) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Complaints Management Table */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900">
                  All Submitted Complaints
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Showing {filteredComplaints.length} of {complaints.length} complaints
                </p>
              </div>

              {/* Segmented Status Filter */}
              <div
                role="tablist"
                aria-label="Filter complaints by status"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full"
              >
                {(['All', ...COMPLAINT_STATUSES] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={statusFilter === status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === status
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Complaint ID, student, title, or category..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
                />
              </div>

              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as 'All' | ComplaintCategory)
                }
                className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-700 sm:w-48"
              >
                <option value="All">All Categories</option>
                {COMPLAINT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                  <th className="py-3 px-4 whitespace-nowrap">ID</th>
                  <th className="py-3 px-4 min-w-[240px]">Complaint & Student</th>
                  <th className="py-3 px-4 whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 whitespace-nowrap">Priority</th>
                  <th className="py-3 px-4 whitespace-nowrap">Date</th>
                  <th className="py-3 px-4 whitespace-nowrap">Status</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredComplaints.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 px-4 text-center text-slate-500">
                      No complaints match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredComplaints.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => handleOpenDrawer(item)}
                      className="hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 font-mono text-xs font-medium text-blue-700 whitespace-nowrap tabular-nums">
                        {item.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-slate-900 line-clamp-1">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                          <span>{item.studentName}</span>
                          {item.adminResponse && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-blue-700">
                                <MessageSquareText
                                  className="w-3 h-3"
                                  aria-hidden="true"
                                />
                                Responded
                              </span>
                            </>
                          )}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <PriorityText priority={item.priority} />
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                        {formatShortDate(item.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusIndicator status={item.status} />
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDrawer(item);
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Slide-Over Complaint Review & Response Drawer */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={handleCloseDrawer}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={`Manage complaint ${selectedComplaint.id}`}
            className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {selectedComplaint.id}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Manage Complaint
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close panel"
                onClick={handleCloseDrawer}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {selectedComplaint.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  <span>{selectedComplaint.category}</span>
                  <span aria-hidden="true">·</span>
                  <PriorityText priority={selectedComplaint.priority} />
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {formatDateTime(selectedComplaint.createdAt)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Student Name</p>
                  <p className="mt-0.5 font-medium text-slate-900">
                    {selectedComplaint.studentName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="mt-0.5 font-medium text-slate-900 break-all">
                    {selectedComplaint.email}
                  </p>
                </div>
                {selectedComplaint.location && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-500">Location</p>
                    <p className="mt-0.5 font-medium text-slate-900">
                      {selectedComplaint.location}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  Student Description
                </p>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 border border-slate-200 rounded-lg p-4">
                  {selectedComplaint.description}
                </p>
              </div>

              {/* Status Updater */}
              <div>
                <label
                  htmlFor="drawer-status-select"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  Update Status
                </label>
                <select
                  id="drawer-status-select"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as ComplaintStatus)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-blue-600"
                >
                  {COMPLAINT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Official Response Editor */}
              <div>
                <label
                  htmlFor="drawer-response-input"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  Official Admin Response
                </label>
                <textarea
                  id="drawer-response-input"
                  rows={5}
                  maxLength={1000}
                  value={draftResponse}
                  onChange={(e) => setDraftResponse(e.target.value)}
                  placeholder="Write an update or resolution summary visible to the student when they track this Complaint ID..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 resize-y focus:border-blue-600"
                />
                <p className="mt-1.5 text-xs text-slate-500 flex justify-between">
                  <span>Visible immediately on the Track Complaint page</span>
                  <span className="tabular-nums">{draftResponse.length}/1000</span>
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  Delete
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-3 py-2 text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 cursor-pointer"
                  >
                    Confirm Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-2 py-2 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveUpdate}
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Save Update
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
