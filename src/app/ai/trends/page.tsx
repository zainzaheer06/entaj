'use client';

import React from 'react';
import { Eye, TrendingUp, TrendingDown, Minus, Calendar } from 'lucide-react';
import Chart from '@/components/Chart';
import { monthlyTrends } from '@/lib/demo-data';

const trendInsights = [
  { metric: 'Production Volume', trend: 'up', change: '+12.5%', period: 'vs last month', insight: 'Production has steadily increased over the past 6 months' },
  { metric: 'Efficiency Rate', trend: 'up', change: '+4.1%', period: 'vs last month', insight: 'Efficiency improvements correlate with reduced downtime' },
  { metric: 'Defect Rate', trend: 'down', change: '-53%', period: 'vs 6 months ago', insight: 'Quality initiatives have significantly reduced defects' },
  { metric: 'Alert Frequency', trend: 'down', change: '-28%', period: 'vs last month', insight: 'Better training has reduced under-fill incidents' },
];

export default function TrendAnalysisPage() {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="text-green-500" size={20} />;
      case 'down': return <TrendingDown className="text-green-500" size={20} />;
      default: return <Minus className="text-gray-500" size={20} />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Eye className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Trend Analysis</h1>
            <p className="text-sm text-gray-500">Long-term patterns and trend insights</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Calendar size={16} />
            Last 6 Months
          </button>
        </div>
      </div>

      {/* Trend Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {trendInsights.map((item) => (
          <div key={item.metric} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">{item.metric}</span>
              {getTrendIcon(item.trend)}
            </div>
            <p className={`text-2xl font-bold ${
              item.trend === 'up' ? 'text-green-600' : 
              item.trend === 'down' && item.metric.includes('Defect') ? 'text-green-600' :
              item.trend === 'down' && item.metric.includes('Alert') ? 'text-green-600' :
              'text-gray-900'
            }`}>
              {item.change}
            </p>
            <p className="text-xs text-gray-500 mt-1">{item.period}</p>
            <p className="text-sm text-gray-600 mt-3">{item.insight}</p>
          </div>
        ))}
      </div>

      {/* Production Trend */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Production Volume Trend</h2>
        <Chart
          data={monthlyTrends}
          type="area"
          xAxisKey="month"
          dataKeys={[{ key: 'production', color: '#8822d4', name: 'Production Volume' }]}
          height={300}
        />
      </div>

      {/* Multi-metric Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Efficiency Trend</h2>
          <Chart
            data={monthlyTrends}
            type="line"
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

      {/* Key Observations */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Observations</h2>
        <div className="space-y-4">
          {[
            { title: 'Consistent Growth', description: 'Production volume has shown consistent month-over-month growth of approximately 7-8%.' },
            { title: 'Quality Improvement', description: 'Defect rate has decreased from 2.1% to 0.9% over the past 6 months, exceeding the target of 1%.' },
            { title: 'Efficiency Plateau', description: 'Efficiency is approaching the theoretical maximum. Further gains may require equipment upgrades.' },
            { title: 'Seasonal Pattern', description: 'Historical data suggests a slight dip in production during holiday periods, plan accordingly.' },
          ].map((obs, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-6 h-6 rounded-full bg-[#8822d4] text-white flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{obs.title}</h4>
                <p className="text-sm text-gray-600">{obs.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
