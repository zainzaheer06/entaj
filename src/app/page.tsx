'use client';

import React, { useState, useEffect } from 'react';
import { Package, Beef, Snowflake, AlertTriangle, TrendingUp, Clock, Activity, Target } from 'lucide-react';
import StatCard from '@/components/StatCard';
import RackCard from '@/components/RackCard';
import AlertItem from '@/components/AlertItem';
import VideoPlayer from '@/components/VideoPlayer';
import CurrentRackProgress from '@/components/CurrentRackProgress';
import Chart from '@/components/Chart';
import { dashboardStats, hourlyProduction, alerts, generateRacks, recentActivity } from '@/lib/demo-data';

export default function DashboardPage() {
  const [racks, setRacks] = useState(generateRacks());
  const [activeAlerts, setActiveAlerts] = useState(alerts.filter(a => a.status === 'active'));
  const [liveStats, setLiveStats] = useState(dashboardStats);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        totalToday: prev.totalToday + Math.floor(Math.random() * 3),
        freshToday: prev.freshToday + Math.floor(Math.random() * 2),
        frozenToday: prev.frozenToday + Math.floor(Math.random() * 2),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Simulate rack updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRacks(generateRacks());
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleResolveAlert = (id: number) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time production monitoring and analytics</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock size={16} />
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Today"
          value={liveStats.totalToday}
          change={liveStats.totalTodayChange}
          icon={Package}
          color="primary"
        />
        <StatCard
          title="Fresh Products"
          value={liveStats.freshToday}
          change={liveStats.freshTodayChange}
          icon={Beef}
          color="success"
        />
        <StatCard
          title="Frozen Products"
          value={liveStats.frozenToday}
          change={liveStats.frozenTodayChange}
          icon={Snowflake}
          color="primary"
        />
        <StatCard
          title="Active Alerts"
          value={activeAlerts.length}
          icon={AlertTriangle}
          color={activeAlerts.length > 0 ? 'danger' : 'success'}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Video & Current Rack */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Video Feed */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Live Conveyor Feed</h2>
              <span className="text-xs text-gray-500">Camera 1 - Main Line</span>
            </div>
            <div className="aspect-video">
              <VideoPlayer src="/entaj-1.mp4" title="Main Conveyor" />
            </div>
          </div>

          {/* Hourly Production Chart */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Hourly Production</h2>
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#8822d4]">
                <option>Today</option>
                <option>Yesterday</option>
                <option>Last 7 days</option>
              </select>
            </div>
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
        </div>

        {/* Right Column - Alerts & Activity */}
        <div className="space-y-6">
          {/* Current Rack Progress */}
          <CurrentRackProgress rackId={15} />

          {/* Active Alerts */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Active Alerts</h2>
              <span className="badge badge-danger">{activeAlerts.length} Active</span>
            </div>
            <div className="space-y-3">
              {activeAlerts.length > 0 ? (
                activeAlerts.map((alert) => (
                  <AlertItem
                    key={alert.id}
                    alert={alert}
                    onResolve={handleResolveAlert}
                    compact
                  />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Activity size={40} className="mx-auto mb-2 text-green-500" />
                  <p>All systems running smoothly!</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-3 text-sm"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activity.type === 'success'
                        ? 'bg-green-500'
                        : activity.type === 'warning'
                        ? 'bg-amber-500'
                        : 'bg-[#8822d4]'
                    }`}
                  />
                  <span className="flex-1 text-gray-700">{activity.action}</span>
                  <span className="text-gray-400 text-xs">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rack Status Grid */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Rack Status Monitor</h2>
            <p className="text-sm text-gray-500">Real-time rack fill status (minimum 12 packets required)</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-green-500"></span>
              Complete (12)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500"></span>
              Warning (11)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-red-500"></span>
              Alert (&lt;11)
            </span>
          </div>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-3">
          {racks.slice(0, 24).map((rack) => (
            <RackCard
              key={rack.id}
              id={rack.id}
              count={rack.count}
              sku={rack.sku}
            />
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Efficiency Rate"
          value={liveStats.efficiency}
          icon={TrendingUp}
          color="success"
          suffix="%"
        />
        <StatCard
          title="Throughput"
          value={liveStats.throughput}
          icon={Activity}
          color="primary"
          suffix="/hr"
        />
        <StatCard
          title="Fill Rate"
          value={liveStats.fillRate}
          icon={Target}
          color="success"
          suffix="%"
        />
        <StatCard
          title="Defect Rate"
          value={liveStats.defectRate}
          icon={AlertTriangle}
          color="warning"
          suffix="%"
        />
      </div>
    </div>
  );
}
