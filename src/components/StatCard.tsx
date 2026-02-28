'use client';

import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn, formatNumber, formatPercentage } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  change?: number;
  icon: LucideIcon;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  suffix?: string;
}

const colorClasses = {
  primary: {
    bg: 'bg-[#f3e8ff]',
    icon: 'text-[#8822d4]',
    iconBg: 'bg-[#8822d4]/10',
  },
  success: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    iconBg: 'bg-green-100',
  },
  warning: {
    bg: 'bg-amber-50',
    icon: 'text-amber-600',
    iconBg: 'bg-amber-100',
  },
  danger: {
    bg: 'bg-red-50',
    icon: 'text-red-600',
    iconBg: 'bg-red-100',
  },
};

export default function StatCard({ title, value, change, icon: Icon, color = 'primary', suffix }: StatCardProps) {
  const colors = colorClasses[color];
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {formatNumber(value)}
            {suffix && <span className="text-lg font-normal text-gray-500 ml-1">{suffix}</span>}
          </p>
          {change !== undefined && (
            <div className={cn('flex items-center gap-1 mt-2', isPositive ? 'text-green-600' : 'text-red-600')}>
              {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span className="text-sm font-medium">{formatPercentage(change)}</span>
              <span className="text-xs text-gray-400">vs yesterday</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', colors.iconBg)}>
          <Icon className={colors.icon} size={24} />
        </div>
      </div>
    </div>
  );
}
