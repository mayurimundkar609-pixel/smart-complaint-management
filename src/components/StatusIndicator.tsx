import { CheckCircle2, Clock, LoaderCircle } from 'lucide-react';
import type { ComplaintPriority, ComplaintStatus } from '../types/complaint';

interface StatusIndicatorProps {
  status: ComplaintStatus;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  if (status === 'Resolved') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 whitespace-nowrap">
        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        Resolved
      </span>
    );
  }

  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 whitespace-nowrap">
        <LoaderCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        In Progress
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 whitespace-nowrap">
      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
      Pending
    </span>
  );
}

interface PriorityTextProps {
  priority: ComplaintPriority;
}

export function PriorityText({ priority }: PriorityTextProps) {
  if (priority === 'High') {
    return <span className="text-xs font-semibold text-red-700">High</span>;
  }
  if (priority === 'Medium') {
    return <span className="text-xs font-medium text-amber-700">Medium</span>;
  }
  return <span className="text-xs font-medium text-slate-600">Low</span>;
}
