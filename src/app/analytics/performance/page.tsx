'use client';

import React from 'react';
import { LineChart, TrendingUp, Activity, Zap, Clock } from 'lucide-react';
import StatCard from '@/components/StatCard';
import Chart from '@/components/Chart';
import { monthlyTrends } from '@/lib/demo-data';

const performanceData = [
  { time: '6 AM', throughput: 120, efficiency: 94 },
  { time: '8 AM', throughput: 145, efficiency: 97 },
  { time: '10 AM', throughput: 160, efficiency: 98 },
  { time: '12 PM', throughput: 140, efficiency: 95 },
  { time: '2 PM', throughput: 155, efficiency: 97 },
  { time: '4 PM', throughput: 150, efficiency: 96 },
];

export default function PerformanceMetricsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <LineChart className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Performance Metrics</h1>
            <p className="text-sm text-gray-500">Key performance indicators and trends</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Throughput" value={145} suffix="/hr" icon={Zap} color="primary" change={8.5} />
        <StatCard title="Efficiency" value={97.8} suffix="%" icon={TrendingUp} color="success" change={2.3} />
        <StatCard title="Uptime" value={99.2} suffix="%" icon={Activity} color="success" />
        <StatCard title="Avg Cycle Time" value={4.2} suffix="s" icon={Clock} color="primary" />
      </div>

      {/* Performance Chart */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Throughput vs Efficiency - Today</h2>
        <Chart
          data={performanceData}
          type="line"
          xAxisKey="time"
          dataKeys={[
            { key: 'throughput', color: '#8822d4', name: 'Throughput (units/hr)' },
            { key: 'efficiency', color: '#10b981', name: 'Efficiency (%)' },
          ]}
          height={300}
        />
      </div>

      {/* Monthly Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Efficiency Trend</h2>
          <Chart
            data={monthlyTrends}
            type="area"
            xAxisKey="month"
            dataKeys={[{ key: 'efficiency', color: '#10b981', name: 'Efficiency %' }]}
            height={250}
          />
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Defect Rate Trend</h2>
          <Chart
            data={monthlyTrends}
            type="line"
            xAxisKey="month"
            dataKeys={[{ key: 'defects', color: '#ef4444', name: 'Defect Rate %' }]}
            height={250}
          />
        </div>
      </div>

      {/* Performance Table */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Metric</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Current</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Target</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Trend</th>
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Throughput', current: '145/hr', target: '150/hr', status: 'on-track', trend: '+8.5%' },
                { metric: 'Efficiency', current: '97.8%', target: '95%', status: 'achieved', trend: '+2.3%' },
                { metric: 'Defect Rate', current: '2.3%', target: '3%', status: 'achieved', trend: '-15%' },
                { metric: 'Uptime', current: '99.2%', target: '98%', status: 'achieved', trend: '+0.5%' },
                { metric: 'Fill Rate', current: '97.7%', target: '95%', status: 'achieved', trend: '+1.2%' },
              ].map((row) => (
                <tr key={row.metric} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{row.metric}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{row.current}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{row.target}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${row.status === 'achieved' ? 'badge-success' : 'badge-warning'}`}>
                      {row.status === 'achieved' ? 'Achieved' : 'On Track'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-green-600">{row.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
