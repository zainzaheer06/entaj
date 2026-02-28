'use client';

import React, { useState, useEffect } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import RackCard from '@/components/RackCard';
import { generateRacks } from '@/lib/demo-data';

export default function LiveRackStatusPage() {
  const [racks, setRacks] = useState(generateRacks());
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refreshRacks = () => {
    setRacks(generateRacks());
    setLastUpdate(new Date());
  };

  useEffect(() => {
    const interval = setInterval(refreshRacks, 10000);
    return () => clearInterval(interval);
  }, []);

  const completeCount = racks.filter(r => r.count === 12).length;
  const warningCount = racks.filter(r => r.count === 11).length;
  const alertCount = racks.filter(r => r.count < 11).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Activity className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Live Rack Status</h1>
            <p className="text-sm text-gray-500">Real-time rack fill monitoring</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </span>
          <button
            onClick={refreshRacks}
            className="btn-primary flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gray-100">
            <Activity className="text-gray-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Racks</p>
            <p className="text-2xl font-bold text-gray-900">{racks.length}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-4 h-4 rounded bg-green-500"></div>
          <div>
            <p className="text-sm text-gray-500">Complete (12)</p>
            <p className="text-2xl font-bold text-green-600">{completeCount}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-4 h-4 rounded bg-amber-500"></div>
          <div>
            <p className="text-sm text-gray-500">Warning (11)</p>
            <p className="text-2xl font-bold text-amber-600">{warningCount}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <div>
            <p className="text-sm text-gray-500">Alert (&lt;11)</p>
            <p className="text-2xl font-bold text-red-600">{alertCount}</p>
          </div>
        </div>
      </div>

      {/* Rack Grid */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">All Racks</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-green-500"></span>
              Complete
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500"></span>
              Warning
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-red-500"></span>
              Alert
            </span>
          </div>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-3">
          {racks.map((rack) => (
            <RackCard
              key={rack.id}
              id={rack.id}
              count={rack.count}
              sku={rack.sku}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
