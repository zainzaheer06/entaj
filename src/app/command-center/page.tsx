'use client';

import React, { useState } from 'react';
import { Monitor, Volume2, VolumeX, Maximize2, AlertTriangle, Activity, Package, Clock } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import CurrentRackProgress from '@/components/CurrentRackProgress';
import AlertItem from '@/components/AlertItem';
import { alerts, dashboardStats } from '@/lib/demo-data';
import { formatNumber } from '@/lib/utils';

export default function CommandCenterPage() {
  const [activeAlerts, setActiveAlerts] = useState(alerts.filter(a => a.status === 'active'));
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleResolveAlert = (id: number) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Monitor className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Command Center</h1>
            <p className="text-sm text-gray-500">Real-time production monitoring</p>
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
          <button className="p-2 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
            <Maximize2 size={20} />
          </button>
          <div className="flex items-center gap-2 px-3 py-2 bg-red-50 rounded-lg">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-red-600">LIVE</span>
          </div>
        </div>
      </div>

      {/* Live Stats Bar */}
      <div className="grid grid-cols-4 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#f3e8ff]">
            <Package className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Today</p>
            <p className="text-2xl font-bold text-gray-900">{formatNumber(dashboardStats.totalToday)}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-100">
            <Activity className="text-green-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Throughput</p>
            <p className="text-2xl font-bold text-gray-900">{dashboardStats.throughput}/hr</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-100">
            <AlertTriangle className="text-amber-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Alerts</p>
            <p className="text-2xl font-bold text-gray-900">{activeAlerts.length}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-100">
            <Clock className="text-blue-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Uptime</p>
            <p className="text-2xl font-bold text-gray-900">99.8%</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Feed - Large */}
        <div className="lg:col-span-2">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Primary Feed - Main Conveyor</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Camera 1</span>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              </div>
            </div>
            <div className="aspect-video">
              <VideoPlayer src="/entaj-1.mp4" title="Main Conveyor" />
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* Current Rack */}
          <CurrentRackProgress rackId={15} />

          {/* Secondary Video Feed */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-gray-900">Secondary Feed</h3>
              <span className="text-xs text-gray-500">Camera 2</span>
            </div>
            <div className="aspect-video">
              <VideoPlayer src="/entaj-2.mp4" title="Packaging Area" />
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Active Alerts</h2>
          <span className="badge badge-danger">{activeAlerts.length} Requiring Attention</span>
        </div>
        <div className="space-y-3">
          {activeAlerts.length > 0 ? (
            activeAlerts.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onResolve={handleResolveAlert}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              <Activity size={48} className="mx-auto mb-3 text-green-500" />
              <p className="text-lg font-medium">All Clear!</p>
              <p className="text-sm">No active alerts at this time</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
