'use client';

import React from 'react';
import { CheckCircle, TrendingUp, AlertTriangle, Target } from 'lucide-react';
import StatCard from '@/components/StatCard';
import Chart from '@/components/Chart';
import { weeklyProduction } from '@/lib/demo-data';

const qualityMetrics = [
  { name: 'Complete Racks', value: 92.3, target: 95, status: 'warning' },
  { name: 'Defect Rate', value: 2.3, target: 3, status: 'good' },
  { name: 'First Pass Yield', value: 97.8, target: 95, status: 'good' },
  { name: 'On-Time Delivery', value: 98.5, target: 98, status: 'good' },
];

export default function QualityControlPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-green-100">
            <CheckCircle className="text-green-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quality Control</h1>
            <p className="text-sm text-gray-500">Monitor quality metrics and standards</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Quality Score" value={97.8} suffix="%" icon={CheckCircle} color="success" />
        <StatCard title="Defect Rate" value={2.3} suffix="%" icon={AlertTriangle} color="warning" />
        <StatCard title="Fill Rate" value={97.7} suffix="%" icon={Target} color="success" />
        <StatCard title="Trend" value={5.2} suffix="%" change={5.2} icon={TrendingUp} color="success" />
      </div>

      {/* Quality Metrics */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quality Metrics vs Targets</h2>
        <div className="space-y-4">
          {qualityMetrics.map((metric) => (
            <div key={metric.name} className="flex items-center gap-4">
              <div className="w-40 text-sm font-medium text-gray-700">{metric.name}</div>
              <div className="flex-1">
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      metric.status === 'good' ? 'bg-green-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min(metric.value, 100)}%` }}
                  />
                </div>
              </div>
              <div className="w-20 text-right">
                <span className={`text-sm font-semibold ${
                  metric.status === 'good' ? 'text-green-600' : 'text-amber-600'
                }`}>
                  {metric.value}%
                </span>
              </div>
              <div className="w-24 text-right text-sm text-gray-500">
                Target: {metric.target}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Alert Trend</h2>
          <Chart
            data={weeklyProduction}
            type="line"
            xAxisKey="day"
            dataKeys={[{ key: 'alerts', color: '#ef4444', name: 'Alerts' }]}
            height={250}
          />
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quality Score by Category</h2>
          <Chart
            data={[
              { name: 'Fresh', value: 98.2, color: '#10b981' },
              { name: 'Frozen', value: 97.4, color: '#8822d4' },
            ]}
            type="pie"
            height={250}
          />
        </div>
      </div>
    </div>
  );
}
