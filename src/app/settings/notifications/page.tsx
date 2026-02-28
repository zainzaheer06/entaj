'use client';

import React, { useState } from 'react';
import { Bell, Mail, Smartphone, Monitor, Volume2, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { notificationSettings } from '@/lib/demo-data';

export default function NotificationsPage() {
  const [settings, setSettings] = useState(notificationSettings);

  const toggleSetting = (category: string, type: 'email' | 'push' | 'inApp' | 'sound') => {
    setSettings(prev => prev.map(s => 
      s.category === category ? { ...s, [type]: !s[type] } : s
    ));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Bell className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notification Settings</h1>
            <p className="text-sm text-gray-500">Configure how you receive alerts and updates</p>
          </div>
        </div>
        <button className="btn-primary">Save Changes</button>
      </div>

      {/* Quick Settings */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50">
            <Mail size={20} className="text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Email</p>
            <p className="text-sm text-gray-500">Enabled</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-green-50">
            <Smartphone size={20} className="text-green-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Push</p>
            <p className="text-sm text-gray-500">Enabled</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50">
            <Monitor size={20} className="text-purple-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">In-App</p>
            <p className="text-sm text-gray-500">Enabled</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-50">
            <Volume2 size={20} className="text-orange-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Sound</p>
            <p className="text-sm text-gray-500">3 of 5 enabled</p>
          </div>
        </div>
      </div>

      {/* Notification Categories */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Notification Categories</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  <div className="flex items-center justify-center gap-1">
                    <Mail size={14} /> Email
                  </div>
                </th>
                <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  <div className="flex items-center justify-center gap-1">
                    <Smartphone size={14} /> Push
                  </div>
                </th>
                <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  <div className="flex items-center justify-center gap-1">
                    <Monitor size={14} /> In-App
                  </div>
                </th>
                <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  <div className="flex items-center justify-center gap-1">
                    <Volume2 size={14} /> Sound
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {settings.map((setting) => (
                <tr key={setting.category} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {setting.category === 'Critical Alerts' && <AlertTriangle size={16} className="text-red-500" />}
                      {setting.category === 'Quality Alerts' && <AlertTriangle size={16} className="text-yellow-500" />}
                      {setting.category === 'Production Updates' && <CheckCircle size={16} className="text-green-500" />}
                      {setting.category === 'System Notifications' && <Info size={16} className="text-blue-500" />}
                      {setting.category === 'Daily Reports' && <Mail size={16} className="text-purple-500" />}
                      <span className="font-medium text-gray-900">{setting.category}</span>
                    </div>
                  </td>
                  {(['email', 'push', 'inApp', 'sound'] as const).map((type) => (
                    <td key={type} className="px-6 py-4 text-center">
                      <button
                        onClick={() => toggleSetting(setting.category, type)}
                        className={`w-12 h-6 rounded-full relative transition-colors ${
                          setting[type] ? 'bg-[#8822d4]' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-all ${
                            setting[type] ? 'right-0.5' : 'left-0.5'
                          }`}
                        />
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Quiet Hours</h2>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 text-[#8822d4] rounded focus:ring-[#8822d4]" />
            <span className="text-gray-700">Enable quiet hours</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">From</span>
            <input type="time" defaultValue="22:00" className="px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8822d4]" />
            <span className="text-gray-600">to</span>
            <input type="time" defaultValue="07:00" className="px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8822d4]" />
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-2">During quiet hours, only critical alerts will be sent. All other notifications will be queued.</p>
      </div>

      {/* Email Preferences */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Email Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Daily Summary</p>
              <p className="text-sm text-gray-500">Receive a daily digest of production metrics at 8:00 AM</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-[#8822d4] relative">
              <span className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5" />
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Weekly Report</p>
              <p className="text-sm text-gray-500">Receive weekly analytics report every Monday</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-[#8822d4] relative">
              <span className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5" />
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Performance Insights</p>
              <p className="text-sm text-gray-500">AI-generated insights when significant patterns detected</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-gray-200 relative">
              <span className="absolute w-5 h-5 bg-white rounded-full top-0.5 left-0.5" />
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Enable GPT-5.2-Codex for all clients</p>
              <p className="text-sm text-gray-500">Use advanced AI model for enhanced production analysis and recommendations</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-[#8822d4] relative">
              <span className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
