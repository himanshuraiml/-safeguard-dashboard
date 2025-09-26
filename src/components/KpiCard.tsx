import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  extra?: React.ReactNode;
  className?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  extra,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 min-h-[140px] flex flex-col ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-pink-50 rounded-lg">
          <Icon className="h-6 w-6 text-pink-600" aria-hidden="true" />
        </div>
        {trend && (
          <div className={`flex items-center text-sm font-medium ${
            trend.direction === 'up' ? 'text-emerald-600' : 'text-red-600'
          }`}>
            {trend.direction === 'up' ? '↗' : '↘'} {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      
      <div className="flex-1">
        <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
        <div className="text-2xl font-bold text-gray-900 mb-2">{value}</div>
        {extra && <div className="mt-auto">{extra}</div>}
      </div>
    </div>
  );
};