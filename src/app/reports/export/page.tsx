'use client';

import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Calendar, Check } from 'lucide-react';

const exportOptions = [
  { id: 'daily', name: 'Daily Report', description: 'Today\'s production summary', icon: FileText },
  { id: 'weekly', name: 'Weekly Report', description: 'Last 7 days overview', icon: FileText },
  { id: 'monthly', name: 'Monthly Report', description: 'Full month analysis', icon: FileText },
  { id: 'sku', name: 'SKU Report', description: 'Per-product breakdown', icon: FileSpreadsheet },
  { id: 'alerts', name: 'Alerts Report', description: 'Alert history and metrics', icon: FileSpreadsheet },
  { id: 'quality', name: 'Quality Report', description: 'Quality control data', icon: FileSpreadsheet },
];

export default function ExportCenterPage() {
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [format, setFormat] = useState<'pdf' | 'excel' | 'csv'>('pdf');
  const [dateRange, setDateRange] = useState('today');

  const toggleReport = (id: string) => {
    setSelectedReports(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Download className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Export Center</h1>
            <p className="text-sm text-gray-500">Generate and download reports</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Selection */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Reports</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {exportOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleReport(option.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedReports.includes(option.id)
                      ? 'border-[#8822d4] bg-[#f3e8ff]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <option.icon className={selectedReports.includes(option.id) ? 'text-[#8822d4]' : 'text-gray-400'} size={24} />
                      <div>
                        <p className="font-medium text-gray-900">{option.name}</p>
                        <p className="text-sm text-gray-500">{option.description}</p>
                      </div>
                    </div>
                    {selectedReports.includes(option.id) && (
                      <div className="w-5 h-5 bg-[#8822d4] rounded-full flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="space-y-4">
          {/* Date Range */}
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Date Range</h2>
            <div className="space-y-2">
              {[
                { value: 'today', label: 'Today' },
                { value: 'week', label: 'Last 7 Days' },
                { value: 'month', label: 'Last 30 Days' },
                { value: 'custom', label: 'Custom Range' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDateRange(option.value)}
                  className={`w-full p-3 rounded-lg text-left text-sm font-medium transition-colors ${
                    dateRange === option.value
                      ? 'bg-[#8822d4] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Format */}
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Export Format</h2>
            <div className="flex gap-2">
              {[
                { value: 'pdf', label: 'PDF' },
                { value: 'excel', label: 'Excel' },
                { value: 'csv', label: 'CSV' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFormat(option.value as any)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    format === option.value
                      ? 'bg-[#8822d4] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Export Button */}
          <button
            disabled={selectedReports.length === 0}
            className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
              selectedReports.length > 0
                ? 'bg-[#8822d4] text-white hover:bg-[#7720b8]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Download size={18} />
            Export {selectedReports.length} Report{selectedReports.length !== 1 ? 's' : ''}
          </button>
        </div>
      </div>

      {/* Recent Exports */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Exports</h2>
        <div className="space-y-3">
          {[
            { name: 'Daily Report - Feb 1, 2026', format: 'PDF', size: '245 KB', time: '2 hours ago' },
            { name: 'Weekly Report - Jan 26-Feb 1', format: 'Excel', size: '1.2 MB', time: 'Yesterday' },
            { name: 'SKU Report - January 2026', format: 'CSV', size: '89 KB', time: '3 days ago' },
          ].map((export_, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="text-[#8822d4]" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{export_.name}</p>
                  <p className="text-xs text-gray-500">{export_.format} • {export_.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">{export_.time}</span>
                <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <Download size={16} className="text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
