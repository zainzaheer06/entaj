'use client';

import React from 'react';
import { BarChart3, TrendingUp, Package, Target } from 'lucide-react';
import StatCard from '@/components/StatCard';
import Chart from '@/components/Chart';
import { hourlyProduction, weeklyProduction, monthlyTrends } from '@/lib/demo-data';

export default function ProductionAnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <BarChart3 className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Production Analytics</h1>
            <p className="text-sm text-gray-500">Comprehensive production data analysis</p>
          </div>
        </div>
        <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#8822d4]">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Production" value={17200} change={12.5} icon={Package} color="primary" />
        <StatCard title="Daily Average" value={2457} change={8.3} icon={BarChart3} color="success" />
        <StatCard title="Target Achievement" value={94.5} suffix="%" icon={Target} color="success" />
        <StatCard title="Growth Rate" value={15.2} suffix="%" icon={TrendingUp} color="primary" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Hourly Production - Today</h2>
          <Chart
            data={hourlyProduction}
            type="bar"
            xAxisKey="hour"
            dataKeys={[
              { key: 'fresh', color: '#10b981', name: 'Fresh' },
              { key: 'frozen', color: '#8822d4', name: 'Frozen' },
            ]}
            height={280}
          />
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Production Trend</h2>
          <Chart
            data={weeklyProduction}
            type="area"
            xAxisKey="day"
            dataKeys={[
              { key: 'fresh', color: '#10b981', name: 'Fresh' },
              { key: 'frozen', color: '#8822d4', name: 'Frozen' },
            ]}
            height={280}
          />
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Production Trends</h2>
        <Chart
          data={monthlyTrends}
          type="line"
          xAxisKey="month"
          dataKeys={[
            { key: 'production', color: '#8822d4', name: 'Production (x100)' },
            { key: 'efficiency', color: '#10b981', name: 'Efficiency %' },
          ]}
          height={300}
        />
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Production by Category</h2>
          <Chart
            data={[
              { name: 'Fresh Products', value: 8600, color: '#10b981' },
              { name: 'Frozen Products', value: 8600, color: '#8822d4' },
            ]}
            type="pie"
            height={250}
          />
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Production Summary</h2>
          <div className="space-y-4">
            {weeklyProduction.map((day) => (
              <div key={day.day} className="flex items-center gap-4">
                <div className="w-12 text-sm font-medium text-gray-700">{day.day}</div>
                <div className="flex-1 flex gap-2">
                  <div className="h-6 bg-green-500 rounded" style={{ width: `${(day.fresh / 3000) * 100}%` }} />
                  <div className="h-6 bg-[#8822d4] rounded" style={{ width: `${(day.frozen / 3000) * 100}%` }} />
                </div>
                <div className="w-20 text-right text-sm font-medium text-gray-900">
                  {(day.fresh + day.frozen).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
