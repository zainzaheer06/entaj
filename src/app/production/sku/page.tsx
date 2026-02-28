'use client';

import React, { useState } from 'react';
import { Tags, Plus, Search, Edit, Trash2, Beef, Snowflake } from 'lucide-react';
import { freshSKUs, frozenSKUs } from '@/lib/demo-data';

export default function SKUManagementPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'fresh' | 'frozen'>('all');

  const allSKUs = [
    ...freshSKUs.map(s => ({ ...s, type: 'Fresh' as const })),
    ...frozenSKUs.map(s => ({ ...s, type: 'Frozen' as const })),
  ];

  const filteredSKUs = allSKUs.filter(sku => {
    const matchesSearch = sku.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sku.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || sku.type.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Tags className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">SKU Management</h1>
            <p className="text-sm text-gray-500">Manage all product SKUs</p>
          </div>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add New SKU
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search SKUs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#8822d4]"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'fresh', 'frozen'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  filter === f
                    ? 'bg-[#8822d4] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SKU Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">SKU ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Product Name</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Category</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Today&apos;s Count</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Target</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSKUs.map((sku) => (
                <tr key={sku.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <span className="text-sm font-medium text-[#8822d4]">{sku.id}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">{sku.name}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      sku.type === 'Fresh' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {sku.type === 'Fresh' ? <Beef size={12} /> : <Snowflake size={12} />}
                      {sku.type}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm font-semibold text-gray-900">{sku.count.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-500">{sku.target.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-[#8822d4] hover:bg-[#f3e8ff] rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#f3e8ff]">
              <Tags className="text-[#8822d4]" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total SKUs</p>
              <p className="text-2xl font-bold text-gray-900">{allSKUs.length}</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100">
              <Beef className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Fresh SKUs</p>
              <p className="text-2xl font-bold text-gray-900">{freshSKUs.length}</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100">
              <Snowflake className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Frozen SKUs</p>
              <p className="text-2xl font-bold text-gray-900">{frozenSKUs.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
