'use client';

import { formatNumber, formatPercent, cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  change?: number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red';
  delay?: number;
}

const colorClasses = {
  blue: 'from-x-blue/20 to-transparent border-x-blue/30 glow-blue',
  green: 'from-x-green/20 to-transparent border-x-green/30 glow-green',
  orange: 'from-x-orange/20 to-transparent border-x-orange/30 glow-orange',
  purple: 'from-x-purple/20 to-transparent border-x-purple/30 glow-purple',
  red: 'from-x-red/20 to-transparent border-x-red/30',
};

const iconColorClasses = {
  blue: 'text-x-blue bg-x-blue/10',
  green: 'text-x-green bg-x-green/10',
  orange: 'text-x-orange bg-x-orange/10',
  purple: 'text-x-purple bg-x-purple/10',
  red: 'text-x-red bg-x-red/10',
};

export default function StatCard({
  title,
  value,
  change,
  icon,
  color,
  delay = 0,
}: StatCardProps) {
  const getTrendIcon = () => {
    if (change === undefined) return null;
    if (change > 0) return <TrendingUp className="w-4 h-4" />;
    if (change < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (change === undefined) return '';
    if (change > 0) return 'text-x-green';
    if (change < 0) return 'text-x-red';
    return 'text-x-secondary';
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 card-hover opacity-0 animate-fade-in',
        colorClasses[color]
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background glow */}
      <div
        className={cn(
          'absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-20',
          color === 'blue' && 'bg-x-blue',
          color === 'green' && 'bg-x-green',
          color === 'orange' && 'bg-x-orange',
          color === 'purple' && 'bg-x-purple',
          color === 'red' && 'bg-x-red'
        )}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={cn('p-3 rounded-xl', iconColorClasses[color])}>
            {icon}
          </div>
          {change !== undefined && (
            <div className={cn('flex items-center gap-1 text-sm font-medium', getTrendColor())}>
              {getTrendIcon()}
              <span>{formatPercent(change)}</span>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-x-secondary text-sm font-medium">{title}</h3>
          <p className="text-3xl font-bold tracking-tight">{formatNumber(value)}</p>
        </div>
      </div>
    </div>
  );
}
