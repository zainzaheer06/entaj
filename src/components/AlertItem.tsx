'use client';

import React from 'react';
import { cn, formatTime } from '@/lib/utils';
import { AlertTriangle, CheckCircle, Clock, X } from 'lucide-react';

interface Alert {
  id: number;
  rackId: number;
  count: number;
  sku: string;
  time: Date;
  status: 'active' | 'resolved';
  type: 'under-fill' | 'warning';
}

interface AlertItemProps {
  alert: Alert;
  onResolve?: (id: number) => void;
  compact?: boolean;
}

export default function AlertItem({ alert, onResolve, compact = false }: AlertItemProps) {
  const isActive = alert.status === 'active';
  const isUnderfill = alert.type === 'under-fill';

  if (compact) {
    return (
      <div
        className={cn(
          'flex items-center gap-3 p-3 rounded-lg border transition-all',
          isActive
            ? 'bg-red-50 border-red-200'
            : 'bg-gray-50 border-gray-200'
        )}
      >
        <div className={cn('p-1.5 rounded-full', isActive ? 'bg-red-100' : 'bg-gray-200')}>
          {isActive ? (
            <AlertTriangle size={14} className="text-red-600" />
          ) : (
            <CheckCircle size={14} className="text-green-600" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            Rack #{alert.rackId} - {alert.count}/12 packets
          </p>
          <p className="text-xs text-gray-500" suppressHydrationWarning>{formatTime(alert.time)}</p>
        </div>
        {isActive && onResolve && (
          <button
            onClick={() => onResolve(alert.id)}
            className="px-2 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-lg hover:bg-green-200 transition-colors"
          >
            Resolve
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl border-2 transition-all',
        isActive
          ? 'bg-red-50 border-red-300 animate-pulse-glow'
          : 'bg-white border-gray-200'
      )}
    >
      <div
        className={cn(
          'p-3 rounded-xl',
          isActive ? 'bg-red-100' : 'bg-green-100'
        )}
      >
        {isActive ? (
          <AlertTriangle size={24} className="text-red-600" />
        ) : (
          <CheckCircle size={24} className="text-green-600" />
        )}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-gray-900">
            {isUnderfill ? 'Under-Fill Alert' : 'Warning'}
          </h4>
          <span
            className={cn(
              'px-2 py-0.5 rounded-full text-xs font-medium',
              isActive ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            )}
          >
            {isActive ? 'Active' : 'Resolved'}
          </span>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          Rack #{alert.rackId} contains only <span className="font-semibold text-red-600">{alert.count}</span> packets (minimum: 12)
        </p>
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
          <span className="flex items-center gap-1"suppressHydrationWarning>
            <Clock size={12} />
            {formatTime(alert.time)}
          </span>
          <span>SKU: {alert.sku}</span>
        </div>
      </div>

      {isActive && onResolve && (
        <button
          onClick={() => onResolve(alert.id)}
          className="btn-primary flex items-center gap-2"
        >
          <CheckCircle size={16} />
          Resolve
        </button>
      )}
    </div>
  );
}
