'use client';

import React from 'react';
import { History, Calendar, Download, Filter } from 'lucide-react';

const rackHistory = [
  { id: 1, rackId: 15, count: 12, sku: 'F-001', time: '10:45 AM', status: 'complete' },
  { id: 2, rackId: 14, count: 12, sku: 'F-002', time: '10:42 AM', status: 'complete' },
  { id: 3, rackId: 13, count: 8, sku: 'Z-001', time: '10:38 AM', status: 'alert' },
  { id: 4, rackId: 12, count: 12, sku: 'F-003', time: '10:35 AM', status: 'complete' },
  { id: 5, rackId: 11, count: 11, sku: 'Z-002', time: '10:31 AM', status: 'warning' },
  { id: 6, rackId: 10, count: 12, sku: 'F-001', time: '10:28 AM', status: 'complete' },
  { id: 7, rackId: 9, count: 12, sku: 'Z-003', time: '10:24 AM', status: 'complete' },
  { id: 8, rackId: 8, count: 9, sku: 'F-002', time: '10:20 AM', status: 'alert' },
  { id: 9, rackId: 7, count: 12, sku: 'Z-001', time: '10:16 AM', status: 'complete' },
  { id: 10, rackId: 6, count: 12, sku: 'F-003', time: '10:12 AM', status: 'complete' },
];

export default function RackHistoryPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <History className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Rack History</h1>
            <p className="text-sm text-gray-500">Historical rack fill data</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Calendar size={16} />
            Today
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
          <p className="text-sm text-gray-500">Total Racks Today</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">156</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Complete Rate</p>
          <p className="text-3xl font-bold text-green-600 mt-1">92.3%</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Warnings</p>
          <p className="text-3xl font-bold text-amber-600 mt-1">8</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Alerts</p>
          <p className="text-3xl font-bold text-red-600 mt-1">4</p>
        </div>
      </div>

      {/* History Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Time</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Rack ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Packet Count</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">SKU</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {rackHistory.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-sm text-gray-600">{item.time}</td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-900">Rack #{item.rackId}</td>
                  <td className="py-4 px-6">
                    <span className={`text-sm font-semibold ${
                      item.count === 12 ? 'text-green-600' : item.count === 11 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {item.count}/12
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-[#8822d4]">{item.sku}</td>
                  <td className="py-4 px-6">
                    <span className={`badge ${
                      item.status === 'complete' ? 'badge-success' : item.status === 'warning' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {item.status === 'complete' ? 'Complete' : item.status === 'warning' ? 'Warning' : 'Alert'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500">Showing 10 of 156 entries</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-[#8822d4] text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
