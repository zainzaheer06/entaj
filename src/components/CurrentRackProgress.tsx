'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CurrentRackProps {
  rackId: number;
  targetCount?: number;
}

export default function CurrentRackProgress({ rackId, targetCount = 12 }: CurrentRackProps) {
  const [currentCount, setCurrentCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Simulate packets being added
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCount((prev) => {
        if (prev >= targetCount) {
          // Reset for next rack simulation
          setTimeout(() => setCurrentCount(0), 2000);
          return prev;
        }
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300);
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [targetCount]);

  const percentage = (currentCount / targetCount) * 100;
  const status = currentCount === targetCount ? 'complete' : currentCount >= 10 ? 'almost' : 'filling';

  const statusColors = {
    complete: 'from-green-500 to-green-400',
    almost: 'from-amber-500 to-amber-400',
    filling: 'from-[#8822d4] to-[#d599f1]',
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-gray-500">Current Rack</h3>
          <p className="text-2xl font-bold text-gray-900">Rack #{rackId}</p>
        </div>
        <div
          className={cn(
            'px-3 py-1 rounded-full text-sm font-medium',
            status === 'complete'
              ? 'bg-green-100 text-green-700'
              : status === 'almost'
              ? 'bg-amber-100 text-amber-700'
              : 'bg-[#f3e8ff] text-[#8822d4]'
          )}
        >
          {status === 'complete' ? 'Complete!' : status === 'almost' ? 'Almost Full' : 'Filling...'}
        </div>
      </div>

      {/* Visual packet representation */}
      <div className="grid grid-cols-6 gap-2 mb-4">
        {Array.from({ length: targetCount }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-10 rounded-lg border-2 transition-all duration-300',
              i < currentCount
                ? 'bg-gradient-to-br from-[#8822d4] to-[#d599f1] border-[#8822d4]'
                : 'bg-gray-100 border-gray-200',
              i === currentCount - 1 && isAnimating && 'scale-110 shadow-lg'
            )}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={cn(
            'absolute inset-y-0 left-0 rounded-full bg-gradient-to-r transition-all duration-500',
            statusColors[status]
          )}
          style={{ width: `${percentage}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-gray-700">
            {currentCount} / {targetCount}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <span className="text-gray-500">
          {targetCount - currentCount} packets remaining
        </span>
        <span className="text-[#8822d4] font-medium">
          {percentage.toFixed(0)}% Complete
        </span>
      </div>
    </div>
  );
}
