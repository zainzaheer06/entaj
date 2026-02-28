'use client';

import React from 'react';
import { Calendar, Download, Printer } from 'lucide-react';
import Chart from '@/components/Chart';
import { weeklyProduction } from '@/lib/demo-data';

export default function WeeklyReportsPage() {
  const weekTotal = weeklyProduction.reduce((acc, d) => acc + d.fresh + d.frozen, 0);
  const weekAlerts = weeklyProduction.reduce((acc, d) => acc + d.alerts, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Calendar className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Weekly Report</h1>
            <p className="text-sm text-gray-500">January 26 - February 1, 2026</p>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Week Total</p>
          <p className="text-3xl font-bold text-gray-900">{weekTotal.toLocaleString()}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Daily Average</p>
          <p className="text-3xl font-bold text-[#8822d4]">{Math.round(weekTotal / 7).toLocaleString()}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Total Alerts</p>
          <p className="text-3xl font-bold text-amber-600">{weekAlerts}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500">Avg Efficiency</p>
          <p className="text-3xl font-bold text-green-600">96.8%</p>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Production Overview</h2>
        <Chart
          data={weeklyProduction}
          type="bar"
          xAxisKey="day"
          dataKeys={[
            { key: 'fresh', color: '#10b981', name: 'Fresh' },
            { key: 'frozen', color: '#8822d4', name: 'Frozen' },
          ]}
          height={300}
        />
      </div>

      {/* Daily Breakdown Table */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Breakdown</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Day</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Fresh</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Frozen</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Total</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Alerts</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {weeklyProduction.map((day, index) => (
              <tr key={day.day} className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">{day.day}</td>
                <td className="py-3 px-4 text-sm text-right text-green-600">{day.fresh.toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-right text-[#8822d4]">{day.frozen.toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-right font-semibold">{(day.fresh + day.frozen).toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-right text-amber-600">{day.alerts}</td>
                <td className="py-3 px-4 text-sm text-right">
                  <span className="badge badge-success">{(95 + index * 0.5).toFixed(1)}%</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-semibold">
              <td className="py-3 px-4 text-sm">Total</td>
              <td className="py-3 px-4 text-sm text-right text-green-600">
                {weeklyProduction.reduce((a, d) => a + d.fresh, 0).toLocaleString()}
              </td>
              <td className="py-3 px-4 text-sm text-right text-[#8822d4]">
                {weeklyProduction.reduce((a, d) => a + d.frozen, 0).toLocaleString()}
              </td>
              <td className="py-3 px-4 text-sm text-right">{weekTotal.toLocaleString()}</td>
              <td className="py-3 px-4 text-sm text-right text-amber-600">{weekAlerts}</td>
              <td className="py-3 px-4 text-sm text-right">96.8%</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Alert Trend */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Alert Trend</h2>
        <Chart
          data={weeklyProduction}
          type="line"
          xAxisKey="day"
          dataKeys={[{ key: 'alerts', color: '#ef4444', name: 'Alerts' }]}
          height={200}
        />
      </div>
    </div>
  );
}
