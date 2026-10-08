import React from 'react';

interface StatusBadgeProps {
  status: 'Taken' | 'Pending' | 'Missed' | 'Upcoming' | 'Completed' | 'Cancelled' | 'Active' | 'Revoked' | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';
  let dotStyle = 'bg-slate-400';

  switch (status.toLowerCase()) {
    case 'taken':
    case 'completed':
    case 'active':
      badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      dotStyle = 'bg-emerald-500';
      break;
    case 'pending':
    case 'upcoming':
    case 'pending invite':
      badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200';
      dotStyle = 'bg-amber-500';
      break;
    case 'missed':
    case 'cancelled':
    case 'revoked':
      badgeStyle = 'bg-rose-50 text-rose-700 border-rose-200';
      dotStyle = 'bg-rose-500';
      break;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyle} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
      {status}
    </span>
  );
};
