'use client';

import React from 'react';
import { Lightbulb, ArrowRight, CheckCircle, Clock, Zap, TrendingUp, Shield, Settings } from 'lucide-react';

const recommendations = [
  {
    id: 1,
    priority: 'high',
    category: 'Production',
    title: 'Increase Line 2 Speed by 8%',
    description: 'Analysis shows Line 2 can handle increased throughput without quality degradation. This could add 120 packets/hour.',
    impact: '+5.2% daily output',
    confidence: 94,
    icon: TrendingUp,
    status: 'pending',
  },
  {
    id: 2,
    priority: 'high',
    category: 'Quality',
    title: 'Adjust Camera 3 Position',
    description: 'Camera 3 has 12% higher false positive rate. Adjusting angle by 5° could improve detection accuracy.',
    impact: '-45% false alerts',
    confidence: 89,
    icon: Shield,
    status: 'pending',
  },
  {
    id: 3,
    priority: 'medium',
    category: 'Efficiency',
    title: 'Schedule Maintenance at 2PM',
    description: 'Historical data shows lowest production demand between 2-3 PM. Scheduling maintenance here minimizes impact.',
    impact: '+2.1% uptime',
    confidence: 92,
    icon: Settings,
    status: 'implemented',
  },
  {
    id: 4,
    priority: 'medium',
    category: 'Production',
    title: 'Prioritize Fresh SKUs on Line 1',
    description: 'Line 1 shows 4% better efficiency with Fresh products. Reassigning could improve overall throughput.',
    impact: '+3.8% efficiency',
    confidence: 86,
    icon: Zap,
    status: 'pending',
  },
  {
    id: 5,
    priority: 'low',
    category: 'Quality',
    title: 'Update Threshold for SKU-FR-003',
    description: 'SKU-FR-003 has consistent borderline alerts. Adjusting threshold from 12 to 11 could reduce noise.',
    impact: '-8 daily alerts',
    confidence: 78,
    icon: Shield,
    status: 'pending',
  },
];

const quickActions = [
  { action: 'Apply Production Optimizations', count: 2, impact: '+8.9% output' },
  { action: 'Implement Quality Suggestions', count: 2, impact: '-53% false positives' },
  { action: 'Enable Efficiency Improvements', count: 1, impact: '+2.1% uptime' },
];

export default function RecommendationsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Lightbulb className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Smart Recommendations</h1>
            <p className="text-sm text-gray-500">AI-powered suggestions to optimize operations</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-500">Active Recommendations</p>
            <p className="text-xl font-bold text-[#8822d4]">5</p>
          </div>
          <button className="btn-primary">
            Apply All High Priority
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((qa) => (
          <div key={qa.action} className="card p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{qa.action}</span>
              <span className="px-2 py-0.5 text-xs bg-[#8822d4]/10 text-[#8822d4] rounded-full">{qa.count}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-green-600">{qa.impact}</span>
              <ArrowRight size={16} className="text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {recommendations.map((rec) => {
          const Icon = rec.icon;
          return (
            <div key={rec.id} className="card p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    rec.priority === 'high' ? 'bg-red-50' :
                    rec.priority === 'medium' ? 'bg-yellow-50' : 'bg-gray-50'
                  }`}>
                    <Icon className={
                      rec.priority === 'high' ? 'text-red-500' :
                      rec.priority === 'medium' ? 'text-yellow-500' : 'text-gray-500'
                    } size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {rec.priority}
                      </span>
                      <span className="px-2 py-0.5 text-xs bg-[#8822d4]/10 text-[#8822d4] rounded-full">
                        {rec.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={14} className="text-green-500" />
                        <span className="text-sm font-medium text-green-600">Impact: {rec.impact}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#8822d4] rounded-full"
                            style={{ width: `${rec.confidence}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{rec.confidence}% confidence</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {rec.status === 'implemented' ? (
                    <span className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                      <CheckCircle size={14} />
                      Implemented
                    </span>
                  ) : (
                    <>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                        <Clock size={14} />
                        Later
                      </button>
                      <button className="btn-primary text-sm py-1.5">
                        Apply
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="card p-5 bg-gradient-to-r from-[#8822d4]/5 to-[#D599F1]/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Total Potential Impact</h3>
            <p className="text-sm text-gray-600">Implementing all recommendations could improve operations significantly</p>
          </div>
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-2xl font-bold text-green-600">+14.1%</p>
              <p className="text-xs text-gray-500">Output Increase</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">-53%</p>
              <p className="text-xs text-gray-500">False Alerts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#8822d4]">+2.1%</p>
              <p className="text-xs text-gray-500">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
