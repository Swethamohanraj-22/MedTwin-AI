import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl my-4"
         style={{
           background: 'rgba(10, 15, 40, 0.45)',
           backdropFilter: 'blur(16px)',
           WebkitBackdropFilter: 'blur(16px)',
           border: '1.5px dashed rgba(139, 92, 246, 0.25)',
           boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
         }}>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
           style={{ background: 'rgba(14,165,233,0.15)', color: '#38bdf8' }}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-base font-bold" style={{ color: '#e2e8f0' }}>{title}</h4>
      <p className="text-sm max-w-sm mt-1" style={{ color: '#64748b' }}>{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-4 py-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-700 hover:to-cyan-600 text-white text-xs font-semibold rounded-xl shadow-md transition-all cursor-pointer"
          style={{ boxShadow: '0 4px 16px rgba(139,92,246,0.30)' }}
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
