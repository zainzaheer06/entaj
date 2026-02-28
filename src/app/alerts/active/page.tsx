'use client';

import React, { useState } from 'react';
import { AlertTriangle, Volume2, VolumeX } from 'lucide-react';
import AlertItem from '@/components/AlertItem';
import { alerts } from '@/lib/demo-data';

export default function ActiveAlertsPage() {
  const [activeAlerts, setActiveAlerts] = useState(alerts.filter(a => a.status === 'active'));
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleResolveAlert = (id: number) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleResolveAll = () => {
    setActiveAlerts([]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-red-100">
            <AlertTriangle className="text-red-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Active Alerts</h1>
            <p className="text-sm text-gray-500">{activeAlerts.length} alerts requiring attention</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg border transition-colors ${
              soundEnabled ? 'bg-[#8822d4] text-white border-[#8822d4]' : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          {activeAlerts.length > 0 && (
            <button
              onClick={handleResolveAll}
              className="btn-primary"
            >
              Resolve All
            </button>
          )}
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 border-l-4 border-red-500">
          <p className="text-sm text-gray-500">Critical Alerts</p>
          <p className="text-3xl font-bold text-red-600">{activeAlerts.filter(a => a.count < 10).length}</p>
        </div>
        <div className="card p-4 border-l-4 border-amber-500">
          <p className="text-sm text-gray-500">Under-fill Alerts</p>
          <p className="text-3xl font-bold text-amber-600">{activeAlerts.filter(a => a.type === 'under-fill').length}</p>
        </div>
        <div className="card p-4 border-l-4 border-[#8822d4]">
          <p className="text-sm text-gray-500">Avg Response Time</p>
          <p className="text-3xl font-bold text-[#8822d4]">2.5 min</p>
        </div>
      </div>

      {/* Alert List */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">All Active Alerts</h2>
        {activeAlerts.length > 0 ? (
          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onResolve={handleResolveAlert}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-3xl">✅</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All Clear!</h3>
            <p className="text-gray-500">No active alerts at this time. All racks are properly filled.</p>
          </div>
        )}
      </div>
    </div>
  );
}
