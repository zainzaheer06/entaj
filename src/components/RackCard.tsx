'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface RackProps {
  id: number;
  count: number;
  sku: string;
  onClick?: () => void;
}

export default function RackCard({ id, count, sku, onClick }: RackProps) {
  const [animatedCount, setAnimatedCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedCount(count), 100);
    return () => clearTimeout(timer);
  }, [count]);

  const status = count === 12 ? 'complete' : count >= 11 ? 'warning' : 'alert';
  const percentage = (count / 12) * 100;

  const statusColors = {
    complete: 'border-green-400 bg-green-50',
    warning: 'border-amber-400 bg-amber-50',
    alert: 'border-red-400 bg-red-50 animate-pulse',
  };

  const progressColors = {
    complete: 'bg-green-500',
    warning: 'bg-amber-500',
    alert: 'bg-red-500',
  };

  const statusIcons = {
    complete: '✅',
    warning: '⚠️',
    alert: '🔴',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'p-3 rounded-xl border-2 cursor-pointer transition-all hover:scale-105 hover:shadow-lg',
        statusColors[status]
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-500">Rack #{id}</span>
        <span className="text-lg">{statusIcons[status]}</span>
      </div>
      <div className="text-center">
        <span className="text-2xl font-bold text-gray-900">{animatedCount}</span>
        <span className="text-sm text-gray-500">/12</span>
      </div>
      <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-500', progressColors[status])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-[10px] text-gray-400 mt-2 text-center">{sku}</p>
    </div>
  );
}
