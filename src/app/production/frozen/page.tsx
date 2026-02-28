'use client';

import React from 'react';
import { Snowflake, TrendingUp, Package, Target } from 'lucide-react';
import StatCard from '@/components/StatCard';
import Chart from '@/components/Chart';
import { frozenSKUs, hourlyProduction } from '@/lib/demo-data';

export default function FrozenProductsPage() {
  const totalFrozen = frozenSKUs.reduce((acc, sku) => acc + sku.count, 0);
  const totalTarget = frozenSKUs.reduce((acc, sku) => acc + sku.target, 0);
  const fulfillmentRate = ((totalFrozen / totalTarget) * 100).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#f3e8ff]">
            <Snowflake className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Frozen Products</h1>
            <p className="text-sm text-gray-500">Frozen chicken product tracking and analytics</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Frozen Today" value={totalFrozen} change={15.1} icon={Package} color="primary" />
        <StatCard title="Target" value={totalTarget} icon={Target} color="primary" />
        <StatCard title="Fulfillment Rate" value={parseFloat(fulfillmentRate)} suffix="%" icon={TrendingUp} color="success" />
        <StatCard title="Active SKUs" value={frozenSKUs.length} icon={Snowflake} color="primary" />
      </div>

      {/* SKU Table */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Frozen SKU Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">SKU ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Product Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Count</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Target</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Progress</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {frozenSKUs.map((sku) => {
                const progress = (sku.count / sku.target) * 100;
                const status = progress >= 100 ? 'complete' : progress >= 80 ? 'on-track' : 'behind';
                return (
                  <tr key={sku.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-[#8822d4]">{sku.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{sku.name}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">{sku.count.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{sku.target.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              status === 'complete' ? 'bg-green-500' : status === 'on-track' ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-12">{progress.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`badge ${
                        status === 'complete' ? 'badge-success' : status === 'on-track' ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {status === 'complete' ? 'Complete' : status === 'on-track' ? 'On Track' : 'Behind'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Frozen Products - Hourly Production</h2>
        <Chart
          data={hourlyProduction}
          type="area"
          xAxisKey="hour"
          dataKeys={[{ key: 'frozen', color: '#8822d4', name: 'Frozen Products' }]}
          height={300}
        />
      </div>
    </div>
  );
}
