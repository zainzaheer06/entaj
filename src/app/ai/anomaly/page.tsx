'use client';

import React from 'react';
import { Search, AlertCircle, CheckCircle, Clock, TrendingDown } from 'lucide-react';
import Chart from '@/components/Chart';

const anomalies = [
  { id: 1, type: 'Under-fill Spike', time: '10:32 AM', severity: 'high', description: 'Unusual spike in under-fill alerts detected', status: 'investigating' },
  { id: 2, type: 'Speed Deviation', time: '09:45 AM', severity: 'medium', description: 'Conveyor speed 15% below normal', status: 'resolved' },
  { id: 3, type: 'Pattern Change', time: '08:20 AM', severity: 'low', description: 'Shift change caused temporary pattern deviation', status: 'normal' },
  { id: 4, type: 'Quality Drop', time: 'Yesterday', severity: 'medium', description: 'Quality score dropped 3% briefly', status: 'resolved' },
];

const anomalyData = [
  { time: '6 AM', normal: 95, detected: 92 },
  { time: '7 AM', normal: 95, detected: 94 },
  { time: '8 AM', normal: 95, detected: 88 },
  { time: '9 AM', normal: 95, detected: 96 },
  { time: '10 AM', normal: 95, detected: 78 },
  { time: '11 AM', normal: 95, detected: 94 },
  { time: '12 PM', normal: 95, detected: 93 },
];

export default function AnomalyDetectionPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Search className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Anomaly Detection</h1>
            <p className="text-sm text-gray-500">AI-powered pattern analysis and anomaly alerts</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-medium text-green-600">Monitoring Active</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 border-l-4 border-red-500">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-red-500" size={24} />
            <div>
              <p className="text-sm text-gray-500">Active Anomalies</p>
              <p className="text-2xl font-bold text-red-600">1</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-l-4 border-amber-500">
          <div className="flex items-center gap-3">
            <Clock className="text-amber-500" size={24} />
            <div>
              <p className="text-sm text-gray-500">Investigating</p>
              <p className="text-2xl font-bold text-amber-600">1</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" size={24} />
            <div>
              <p className="text-sm text-gray-500">Resolved Today</p>
              <p className="text-2xl font-bold text-green-600">2</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-l-4 border-[#8822d4]">
          <div className="flex items-center gap-3">
            <TrendingDown className="text-[#8822d4]" size={24} />
            <div>
              <p className="text-sm text-gray-500">Detection Rate</p>
              <p className="text-2xl font-bold text-[#8822d4]">99.2%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Anomaly Chart */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Real-time Anomaly Detection</h2>
        <Chart
          data={anomalyData}
          type="area"
          xAxisKey="time"
          dataKeys={[
            { key: 'normal', color: '#10b981', name: 'Normal Baseline' },
            { key: 'detected', color: '#8822d4', name: 'Detected Pattern' },
          ]}
          height={280}
        />
        <p className="text-sm text-gray-500 mt-4">
          The chart shows detected patterns vs normal baseline. Significant deviations are flagged as anomalies.
        </p>
      </div>

      {/* Anomaly List */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Detected Anomalies</h2>
        <div className="space-y-3">
          {anomalies.map((anomaly) => (
            <div
              key={anomaly.id}
              className={`p-4 rounded-lg border-2 ${
                anomaly.severity === 'high' ? 'border-red-200 bg-red-50' :
                anomaly.severity === 'medium' ? 'border-amber-200 bg-amber-50' :
                'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    anomaly.severity === 'high' ? 'bg-red-100' :
                    anomaly.severity === 'medium' ? 'bg-amber-100' :
                    'bg-gray-100'
                  }`}>
                    <AlertCircle className={
                      anomaly.severity === 'high' ? 'text-red-600' :
                      anomaly.severity === 'medium' ? 'text-amber-600' :
                      'text-gray-600'
                    } size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{anomaly.type}</h4>
                    <p className="text-sm text-gray-600">{anomaly.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`badge ${
                    anomaly.status === 'investigating' ? 'badge-warning' :
                    anomaly.status === 'resolved' ? 'badge-success' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {anomaly.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{anomaly.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
