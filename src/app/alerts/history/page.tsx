'use client';

import React from 'react';
import { History, Calendar, Download, Filter } from 'lucide-react';
import { alerts } from '@/lib/demo-data';
import { formatTime } from '@/lib/utils';

export default function AlertHistoryPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <History className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Alert History</h1>
            <p className="text-sm text-gray-500">Historical alert data and resolution times</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Calendar size={16} />
            Last 7 Days
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter size={16} />
            Filter
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Total Alerts (7 days)</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">47</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Resolved</p>
          <p className="text-3xl font-bold text-green-600 mt-1">45</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Avg Resolution Time</p>
          <p className="text-3xl font-bold text-[#8822d4] mt-1">3.2 min</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Resolution Rate</p>
          <p className="text-3xl font-bold text-green-600 mt-1">95.7%</p>
        </div>
      </div>

      {/* History Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Time</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Alert Type</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Rack</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Count</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">SKU</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Status</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Resolution Time</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-sm text-gray-600">{formatTime(alert.time)}</td>
                  <td className="py-4 px-6">
                    <span className={`badge ${alert.type === 'under-fill' ? 'badge-danger' : 'badge-warning'}`}>
                      {alert.type === 'under-fill' ? 'Under-fill' : 'Warning'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-900">Rack #{alert.rackId}</td>
                  <td className="py-4 px-6 text-sm font-semibold text-red-600">{alert.count}/12</td>
                  <td className="py-4 px-6 text-sm text-[#8822d4]">{alert.sku}</td>
                  <td className="py-4 px-6">
                    <span className={`badge ${alert.status === 'resolved' ? 'badge-success' : 'badge-danger'}`}>
                      {alert.status === 'resolved' ? 'Resolved' : 'Active'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {alert.status === 'resolved' ? '2.5 min' : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
