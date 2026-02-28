'use client';

import React from 'react';
import { Brain, TrendingUp, Wrench, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { aiPredictions } from '@/lib/demo-data';
import Chart from '@/components/Chart';

const forecastData = [
  { day: 'Mon', actual: 4500, predicted: 4600 },
  { day: 'Tue', actual: 4800, predicted: 4700 },
  { day: 'Wed', actual: 4600, predicted: 4650 },
  { day: 'Thu', actual: 5100, predicted: 5000 },
  { day: 'Fri', actual: null, predicted: 5200 },
  { day: 'Sat', actual: null, predicted: 4800 },
  { day: 'Sun', actual: null, predicted: 4200 },
];

export default function AIPredictionsPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'production': return TrendingUp;
      case 'maintenance': return Wrench;
      case 'quality': return CheckCircle;
      default: return AlertTriangle;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'production': return 'bg-green-100 text-green-600';
      case 'maintenance': return 'bg-amber-100 text-amber-600';
      case 'quality': return 'bg-blue-100 text-blue-600';
      default: return 'bg-red-100 text-red-600';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Brain className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Predictions</h1>
            <p className="text-sm text-gray-500">Machine learning-powered insights and forecasts</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-medium text-green-600">AI Active</span>
        </div>
      </div>

      {/* Prediction Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiPredictions.map((prediction) => {
          const Icon = getIcon(prediction.type);
          const colorClass = getColor(prediction.type);
          return (
            <div key={prediction.id} className="card p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${colorClass}`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{prediction.title}</h3>
                    <span className="text-xs font-medium text-[#8822d4] bg-[#f3e8ff] px-2 py-1 rounded-full">
                      {prediction.confidence}% confidence
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{prediction.prediction}</p>
                  <button className="mt-3 text-sm text-[#8822d4] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                    View Details <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Production Forecast */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Production Forecast</h2>
            <p className="text-sm text-gray-500">AI-predicted production for the next 3 days</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#8822d4]"></span>
              Actual
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#d599f1]"></span>
              Predicted
            </span>
          </div>
        </div>
        <Chart
          data={forecastData}
          type="line"
          xAxisKey="day"
          dataKeys={[
            { key: 'actual', color: '#8822d4', name: 'Actual' },
            { key: 'predicted', color: '#d599f1', name: 'Predicted' },
          ]}
          height={300}
        />
      </div>

      {/* AI Summary */}
      <div className="card p-5 bg-gradient-to-r from-[#8822d4]/5 to-[#d599f1]/5">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Brain className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Daily Summary</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Based on current trends, production is expected to increase by <span className="font-semibold text-[#8822d4]">15%</span> next week. 
              The AI has detected a pattern of higher under-fill rates during shift changes, suggesting a need for additional 
              quality checks during these periods. Overall equipment health is good, with Conveyor Belt #2 showing early 
              signs of wear that may require attention within the next 48 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
