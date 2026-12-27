import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Menu, Printer } from 'lucide-react';
import { exportComplaintsToCsv } from '../services/complaintService';
import { COMPLAINT_CATEGORIES, type Complaint } from '../types/complaint';

interface ReportsPageProps {
  complaints: Complaint[];
  isAdminShell: boolean;
  onOpenMobileSidebar?: () => void;
}

export function ReportsPage({
  complaints,
  isAdminShell,
  onOpenMobileSidebar,
}: ReportsPageProps) {
  const summary = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === 'Pending').length;
    const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    // Average resolution time in days for resolved complaints with timestamps
    const resolvedWithDates = complaints.filter((c) => c.status === 'Resolved' && c.resolvedAt);
    let avgResolutionDays = 0;
    if (resolvedWithDates.length > 0) {
      const totalDays = resolvedWithDates.reduce((acc, c) => {
        const diffMs =
          new Date(c.resolvedAt!).getTime() - new Date(c.createdAt).getTime();
        return acc + Math.max(0.5, diffMs / (1000 * 60 * 60 * 24));
      }, 0);
      avgResolutionDays = Number((totalDays / resolvedWithDates.length).toFixed(1));
    }

    return {
      total,
      pending,
      inProgress,
      resolved,
      resolutionRate,
      avgResolutionDays,
    };
  }, [complaints]);

  const categoryBreakdown = useMemo(() => {
    return COMPLAINT_CATEGORIES.map((category) => {
      const items = complaints.filter((c) => c.category === category);
      const pending = items.filter((c) => c.status === 'Pending').length;
      const inProgress = items.filter((c) => c.status === 'In Progress').length;
      const resolved = items.filter((c) => c.status === 'Resolved').length;
      const total = items.length;
      const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;

      return {
        category,
        shortName:
          category === 'Administration'
            ? 'Admin'
            : category === 'Infrastructure'
              ? 'Infra'
              : category,
        total,
        pending,
        inProgress,
        resolved,
        rate,
      };
    }).sort((a, b) => b.total - a.total);
  }, [complaints]);

  // Weekly trend across the month based on actual submission dates
  const weeklyTrendData = useMemo(() => {
    const buckets = [
      { label: 'Week 1', submitted: 0, resolved: 0 },
      { label: 'Week 2', submitted: 0, resolved: 0 },
      { label: 'Week 3', submitted: 0, resolved: 0 },
      { label: 'Week 4', submitted: 0, resolved: 0 },
    ];

    for (const c of complaints) {
      const day = new Date(c.createdAt).getDate();
      const idx = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
      buckets[idx].submitted += 1;
      if (c.status === 'Resolved') {
        buckets[idx].resolved += 1;
      }
    }
    return buckets;
  }, [complaints]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={isAdminShell ? 'min-h-screen bg-slate-50' : ''}>
      {isAdminShell && (
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={onOpenMobileSidebar}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-slate-900 truncate">
              Reports & Analytics
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={() => exportComplaintsToCsv(complaints)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export CSV
            </button>
          </div>
        </header>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {!isAdminShell && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Reports & Analytics
              </h1>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Transparent overview of complaint volumes, resolution trends, and
                department response performance.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0 no-print">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print Report
              </button>
              <button
                type="button"
                onClick={() => exportComplaintsToCsv(complaints)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Export CSV
              </button>
            </div>
          </div>
        )}

        {/* Headline Analytics Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Total Logged</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {summary.total}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Resolution Rate</p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-700 tabular-nums">
              {summary.resolutionRate}%
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Active Open Cases</p>
            <p className="mt-2 font-display text-3xl font-bold text-blue-700 tabular-nums">
              {summary.pending + summary.inProgress}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Avg. Resolution Time</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {summary.avgResolutionDays}d
            </p>
          </div>
        </section>

        {/* Charts Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Weekly Submission vs. Resolved Trend
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-5">
              Complaints grouped by week of submission
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weeklyTrendData}
                  margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="label"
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
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="submitted"
                    name="Submitted"
                    stroke="#1D4ED8"
                    fill="#DBEAFE"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    name="Resolved"
                    stroke="#059669"
                    fill="#D1FAE5"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Category Status Comparison
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-5">
              Stacked counts of Pending, In Progress, and Resolved cases
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryBreakdown}
                  margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="shortName"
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
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.category ?? ''
                    }
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="resolved"
                    name="Resolved"
                    stackId="a"
                    fill="#059669"
                    maxBarSize={38}
                  />
                  <Bar
                    dataKey="inProgress"
                    name="In Progress"
                    stackId="a"
                    fill="#1D4ED8"
                    maxBarSize={38}
                  />
                  <Bar
                    dataKey="pending"
                    name="Pending"
                    stackId="a"
                    fill="#D97706"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={38}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Department Performance Table */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Department Summary Table
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Detailed breakdown of complaint volume and resolution completion by category
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                  <th className="py-3 px-5">Category</th>
                  <th className="py-3 px-4 text-right">Total</th>
                  <th className="py-3 px-4 text-right">Pending</th>
                  <th className="py-3 px-4 text-right">In Progress</th>
                  <th className="py-3 px-4 text-right">Resolved</th>
                  <th className="py-3 px-5 text-right">Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {categoryBreakdown.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-medium text-slate-900">
                      {row.category}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                      {row.total}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-amber-700">
                      {row.pending}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-blue-700">
                      {row.inProgress}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700">
                      {row.resolved}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono tabular-nums text-slate-800">
                      {row.rate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
