'use client';

import React from 'react';
import { FileText, Download, Printer, Calendar } from 'lucide-react';
import { dashboardStats, freshSKUs, frozenSKUs } from '@/lib/demo-data';

export default function DailyReportsPage() {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <FileText className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Daily Report</h1>
            <p className="text-sm text-gray-500">{today}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Printer size={16} />
            Print
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Report Content */}
      <div className="card p-8 space-y-8">
        {/* Header */}
        <div className="text-center border-b border-gray-200 pb-6">
          <h2 className="text-3xl font-bold text-[#8822d4]">ENTAJ</h2>
          <p className="text-lg text-gray-600 mt-1">Daily Production Report</p>
          <p className="text-sm text-gray-500 mt-2">{today}</p>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Production Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Total Production</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalToday.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Fresh Products</p>
              <p className="text-2xl font-bold text-green-600">{dashboardStats.freshToday.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Frozen Products</p>
              <p className="text-2xl font-bold text-blue-600">{dashboardStats.frozenToday.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-[#f3e8ff] rounded-lg text-center">
              <p className="text-sm text-gray-500">Efficiency</p>
              <p className="text-2xl font-bold text-[#8822d4]">{dashboardStats.efficiency}%</p>
            </div>
          </div>
        </div>

        {/* SKU Breakdown */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">SKU Breakdown - Fresh</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-gray-500">SKU</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Product</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">Count</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">Target</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">%</th>
              </tr>
            </thead>
            <tbody>
              {freshSKUs.map((sku) => (
                <tr key={sku.id} className="border-b border-gray-100">
                  <td className="py-2 text-sm text-[#8822d4]">{sku.id}</td>
                  <td className="py-2 text-sm text-gray-900">{sku.name}</td>
                  <td className="py-2 text-sm text-right font-medium">{sku.count}</td>
                  <td className="py-2 text-sm text-right text-gray-500">{sku.target}</td>
                  <td className="py-2 text-sm text-right font-medium text-green-600">
                    {((sku.count / sku.target) * 100).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">SKU Breakdown - Frozen</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-gray-500">SKU</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Product</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">Count</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">Target</th>
                <th className="text-right py-2 text-sm font-medium text-gray-500">%</th>
              </tr>
            </thead>
            <tbody>
              {frozenSKUs.map((sku) => (
                <tr key={sku.id} className="border-b border-gray-100">
                  <td className="py-2 text-sm text-[#8822d4]">{sku.id}</td>
                  <td className="py-2 text-sm text-gray-900">{sku.name}</td>
                  <td className="py-2 text-sm text-right font-medium">{sku.count}</td>
                  <td className="py-2 text-sm text-right text-gray-500">{sku.target}</td>
                  <td className="py-2 text-sm text-right font-medium text-green-600">
                    {((sku.count / sku.target) * 100).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quality & Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Fill Rate</span>
                <span className="text-sm font-medium text-gray-900">{dashboardStats.fillRate}%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Defect Rate</span>
                <span className="text-sm font-medium text-gray-900">{dashboardStats.defectRate}%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Throughput</span>
                <span className="text-sm font-medium text-gray-900">{dashboardStats.throughput}/hr</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Alert Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Total Alerts</span>
                <span className="text-sm font-medium text-gray-900">18</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Resolved</span>
                <span className="text-sm font-medium text-green-600">15</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Avg Response Time</span>
                <span className="text-sm font-medium text-gray-900">2.5 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
          <p>Report generated automatically by Entaj Analytics System</p>
          <p className="mt-1">© 2026 Entaj. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
