'use client';

import React from 'react';
import { Settings, Server, Database, Wifi, Clock, Shield, RefreshCw, HardDrive } from 'lucide-react';

const systemInfo = [
  { label: 'System Version', value: 'Entaj v2.4.1', icon: Server },
  { label: 'Database', value: 'PostgreSQL 15.2', icon: Database },
  { label: 'AI Model', value: 'YOLOv8-L (Custom)', icon: Shield },
  { label: 'Last Backup', value: 'Today, 03:00 AM', icon: Clock },
];

const integrations = [
  { name: 'Camera System', status: 'connected', latency: '12ms', icon: '📹' },
  { name: 'ERP System', status: 'connected', latency: '45ms', icon: '📊' },
  { name: 'SCADA', status: 'connected', latency: '8ms', icon: '⚙️' },
  { name: 'Backup Server', status: 'connected', latency: '23ms', icon: '💾' },
];

export default function SystemPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Settings className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
            <p className="text-sm text-gray-500">Configure system parameters and integrations</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <RefreshCw size={16} />
            Sync
          </button>
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>

      {/* System Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {systemInfo.map((info) => {
          const Icon = info.icon;
          return (
            <div key={info.label} className="card p-4 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#8822d4]/10">
                <Icon size={20} className="text-[#8822d4]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{info.label}</p>
                <p className="font-medium text-gray-900">{info.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* System Health */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">System Health</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">CPU Usage</span>
              <span className="text-sm font-medium text-gray-900">42%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: '42%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Memory Usage</span>
              <span className="text-sm font-medium text-gray-900">67%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 rounded-full" style={{ width: '67%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Storage</span>
              <span className="text-sm font-medium text-gray-900">34%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#8822d4] rounded-full" style={{ width: '34%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Integrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {integrations.map((integration) => (
            <div key={integration.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <p className="font-medium text-gray-900">{integration.name}</p>
                  <p className="text-sm text-gray-500">Latency: {integration.latency}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Connected
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">AI Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Detection Confidence Threshold</label>
              <div className="flex items-center gap-4">
                <input type="range" min="0" max="100" defaultValue="85" className="flex-1" />
                <span className="text-sm font-medium text-gray-900 w-12">85%</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Processing Frame Rate</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8822d4]">
                <option>30 FPS (Recommended)</option>
                <option>60 FPS (High Performance)</option>
                <option>15 FPS (Power Saving)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Model Mode</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8822d4]">
                <option>Standard (Balanced)</option>
                <option>Accuracy (Higher Quality)</option>
                <option>Speed (Lower Latency)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Data Management</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Auto Backup</p>
                <p className="text-sm text-gray-500">Daily at 3:00 AM</p>
              </div>
              <button className="w-12 h-6 rounded-full bg-[#8822d4] relative">
                <span className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Data Retention</p>
                <p className="text-sm text-gray-500">Keep data for 90 days</p>
              </div>
              <select className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#8822d4]">
                <option>30 days</option>
                <option>60 days</option>
                <option selected>90 days</option>
                <option>180 days</option>
                <option>365 days</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <HardDrive size={20} className="text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Storage Used</p>
                  <p className="text-sm text-gray-500">234 GB of 1 TB</p>
                </div>
              </div>
              <button className="text-sm text-[#8822d4] hover:underline">Manage</button>
            </div>
          </div>
        </div>
      </div>

      {/* Maintenance */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Maintenance</h2>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
            <RefreshCw size={16} />
            Clear Cache
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
            <Database size={16} />
            Optimize Database
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
            <Wifi size={16} />
            Test Connections
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100">
            <Server size={16} />
            Check for Updates
          </button>
        </div>
      </div>
    </div>
  );
}
