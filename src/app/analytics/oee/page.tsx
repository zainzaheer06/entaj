'use client';

import React from 'react';
import { Target, Activity, Clock, Wrench, TrendingUp } from 'lucide-react';
import Chart from '@/components/Chart';

const oeeData = [
  { factor: 'Availability', value: 98.5, target: 95 },
  { factor: 'Performance', value: 96.8, target: 95 },
  { factor: 'Quality', value: 97.8, target: 95 },
];

const oeeHistory = [
  { date: 'Mon', oee: 91.2 },
  { date: 'Tue', oee: 92.5 },
  { date: 'Wed', oee: 90.8 },
  { date: 'Thu', oee: 93.1 },
  { date: 'Fri', oee: 94.2 },
  { date: 'Sat', oee: 93.0 },
  { date: 'Sun', oee: 92.3 },
];

export default function OEEDashboardPage() {
  const currentOEE = (oeeData[0].value * oeeData[1].value * oeeData[2].value) / 10000;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Target className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">OEE Dashboard</h1>
            <p className="text-sm text-gray-500">Overall Equipment Effectiveness monitoring</p>
          </div>
        </div>
      </div>

      {/* OEE Score */}
      <div className="card p-8">
        <div className="flex items-center justify-center gap-12">
          <div className="text-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="#8822d4"
                  strokeWidth="12"
                  strokeDasharray={`${currentOEE * 5.53} 553`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">{currentOEE.toFixed(1)}%</span>
                <span className="text-sm text-gray-500">OEE Score</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {oeeData.map((item, index) => (
              <div key={item.factor} className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${
                  index === 0 ? 'bg-green-100' : index === 1 ? 'bg-blue-100' : 'bg-amber-100'
                }`}>
                  {index === 0 ? <Clock className="text-green-600" size={20} /> :
                   index === 1 ? <Activity className="text-blue-600" size={20} /> :
                   <Target className="text-amber-600" size={20} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.factor}</span>
                    <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                  </div>
                  <div className="w-40 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* OEE Components */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5 border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <Clock className="text-green-600" size={24} />
            <div>
              <p className="text-sm text-gray-500">Availability</p>
              <p className="text-2xl font-bold text-gray-900">98.5%</p>
              <p className="text-xs text-gray-500 mt-1">Uptime vs Planned Time</p>
            </div>
          </div>
        </div>
        <div className="card p-5 border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <Activity className="text-blue-600" size={24} />
            <div>
              <p className="text-sm text-gray-500">Performance</p>
              <p className="text-2xl font-bold text-gray-900">96.8%</p>
              <p className="text-xs text-gray-500 mt-1">Actual vs Ideal Speed</p>
            </div>
          </div>
        </div>
        <div className="card p-5 border-l-4 border-amber-500">
          <div className="flex items-center gap-3">
            <Target className="text-amber-600" size={24} />
            <div>
              <p className="text-sm text-gray-500">Quality</p>
              <p className="text-2xl font-bold text-gray-900">97.8%</p>
              <p className="text-xs text-gray-500 mt-1">Good vs Total Output</p>
            </div>
          </div>
        </div>
      </div>

      {/* OEE Trend */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly OEE Trend</h2>
        <Chart
          data={oeeHistory}
          type="area"
          xAxisKey="date"
          dataKeys={[{ key: 'oee', color: '#8822d4', name: 'OEE %' }]}
          height={280}
        />
      </div>

      {/* Losses */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Loss Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-red-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Wrench className="text-red-600" size={18} />
              <span className="text-sm font-medium text-red-800">Downtime Losses</span>
            </div>
            <p className="text-2xl font-bold text-red-600">1.5%</p>
            <p className="text-xs text-red-600 mt-1">Equipment failures, changeovers</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="text-orange-600" size={18} />
              <span className="text-sm font-medium text-orange-800">Speed Losses</span>
            </div>
            <p className="text-2xl font-bold text-orange-600">3.2%</p>
            <p className="text-xs text-orange-600 mt-1">Slow cycles, minor stops</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-yellow-600" size={18} />
              <span className="text-sm font-medium text-yellow-800">Quality Losses</span>
            </div>
            <p className="text-2xl font-bold text-yellow-600">2.2%</p>
            <p className="text-xs text-yellow-600 mt-1">Defects, rework</p>
          </div>
        </div>
      </div>
    </div>
  );
}
