'use client';

import React, { useState } from 'react';
import { SlidersHorizontal, Save, RotateCcw, Info } from 'lucide-react';

export default function ThresholdSettingsPage() {
  const [thresholds, setThresholds] = useState({
    minPacketsPerRack: 12,
    warningLevel: 11,
    criticalLevel: 10,
    maxResponseTime: 5,
    defectRateThreshold: 3,
    efficiencyTarget: 95,
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <SlidersHorizontal className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Threshold Settings</h1>
            <p className="text-sm text-gray-500">Configure alert and quality thresholds</p>
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rack Thresholds */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Rack Fill Thresholds</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Minimum Packets per Rack</label>
                <span className="text-sm font-semibold text-[#8822d4]">{thresholds.minPacketsPerRack}</span>
              </div>
              <input
                type="range"
                min="8"
                max="15"
                value={thresholds.minPacketsPerRack}
                onChange={(e) => setThresholds({ ...thresholds, minPacketsPerRack: parseInt(e.target.value) })}
                className="w-full accent-[#8822d4]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>8</span>
                <span>15</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Warning Level</label>
                <span className="text-sm font-semibold text-amber-600">{thresholds.warningLevel}</span>
              </div>
              <input
                type="range"
                min="8"
                max="12"
                value={thresholds.warningLevel}
                onChange={(e) => setThresholds({ ...thresholds, warningLevel: parseInt(e.target.value) })}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Critical Level</label>
                <span className="text-sm font-semibold text-red-600">{thresholds.criticalLevel}</span>
              </div>
              <input
                type="range"
                min="5"
                max="11"
                value={thresholds.criticalLevel}
                onChange={(e) => setThresholds({ ...thresholds, criticalLevel: parseInt(e.target.value) })}
                className="w-full accent-red-500"
              />
            </div>
          </div>
        </div>

        {/* Performance Thresholds */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Thresholds</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Max Response Time (minutes)</label>
                <span className="text-sm font-semibold text-[#8822d4]">{thresholds.maxResponseTime} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={thresholds.maxResponseTime}
                onChange={(e) => setThresholds({ ...thresholds, maxResponseTime: parseInt(e.target.value) })}
                className="w-full accent-[#8822d4]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Defect Rate Threshold</label>
                <span className="text-sm font-semibold text-[#8822d4]">{thresholds.defectRateThreshold}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={thresholds.defectRateThreshold}
                onChange={(e) => setThresholds({ ...thresholds, defectRateThreshold: parseInt(e.target.value) })}
                className="w-full accent-[#8822d4]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Efficiency Target</label>
                <span className="text-sm font-semibold text-green-600">{thresholds.efficiencyTarget}%</span>
              </div>
              <input
                type="range"
                min="80"
                max="100"
                value={thresholds.efficiencyTarget}
                onChange={(e) => setThresholds({ ...thresholds, efficiencyTarget: parseInt(e.target.value) })}
                className="w-full accent-green-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="card p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Info className="text-blue-600 mt-0.5" size={20} />
          <div>
            <p className="text-sm font-medium text-blue-900">How thresholds work</p>
            <p className="text-sm text-blue-700 mt-1">
              When a rack&apos;s packet count falls below the warning level, a warning notification is triggered.
              If it falls to or below the critical level, a critical alert is sent immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button className="btn-primary flex items-center gap-2">
          <Save size={18} />
          Save Thresholds
        </button>
        <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2">
          <RotateCcw size={18} />
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
