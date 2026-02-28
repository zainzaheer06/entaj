'use client';

import React, { useState } from 'react';
import { Settings, Save, RotateCcw } from 'lucide-react';

export default function RackConfigPage() {
  const [config, setConfig] = useState({
    minPackets: 12,
    warningThreshold: 11,
    alertThreshold: 10,
    autoAlertEnabled: true,
    soundEnabled: true,
    emailNotification: true,
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Settings className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Rack Configuration</h1>
            <p className="text-sm text-gray-500">Configure rack monitoring settings</p>
          </div>
        </div>
      </div>

      {/* Configuration Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Threshold Settings */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Threshold Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Packets per Rack
              </label>
              <input
                type="number"
                value={config.minPackets}
                onChange={(e) => setConfig({ ...config, minPackets: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#8822d4]"
              />
              <p className="text-xs text-gray-500 mt-1">Racks below this count will trigger an alert</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Warning Threshold
              </label>
              <input
                type="number"
                value={config.warningThreshold}
                onChange={(e) => setConfig({ ...config, warningThreshold: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#8822d4]"
              />
              <p className="text-xs text-gray-500 mt-1">Racks at this count will show a warning</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Critical Alert Threshold
              </label>
              <input
                type="number"
                value={config.alertThreshold}
                onChange={(e) => setConfig({ ...config, alertThreshold: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#8822d4]"
              />
              <p className="text-xs text-gray-500 mt-1">Racks at or below this count will trigger a critical alert</p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Auto Alert</p>
                <p className="text-sm text-gray-500">Automatically trigger alerts for under-filled racks</p>
              </div>
              <button
                onClick={() => setConfig({ ...config, autoAlertEnabled: !config.autoAlertEnabled })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  config.autoAlertEnabled ? 'bg-[#8822d4]' : 'bg-gray-300'
                }`}
              >
                <span className={`block w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                  config.autoAlertEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Sound Alerts</p>
                <p className="text-sm text-gray-500">Play audio notification for alerts</p>
              </div>
              <button
                onClick={() => setConfig({ ...config, soundEnabled: !config.soundEnabled })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  config.soundEnabled ? 'bg-[#8822d4]' : 'bg-gray-300'
                }`}
              >
                <span className={`block w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                  config.soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-500">Send email alerts to supervisors</p>
              </div>
              <button
                onClick={() => setConfig({ ...config, emailNotification: !config.emailNotification })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  config.emailNotification ? 'bg-[#8822d4]' : 'bg-gray-300'
                }`}
              >
                <span className={`block w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                  config.emailNotification ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button className="btn-primary flex items-center gap-2">
          <Save size={18} />
          Save Configuration
        </button>
        <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2">
          <RotateCcw size={18} />
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
