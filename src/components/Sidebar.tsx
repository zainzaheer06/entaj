'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Monitor,
  Video,
  Package,
  Snowflake,
  Beef,
  Tags,
  Box,
  Activity,
  History,
  Settings as SettingsIcon,
  Bell,
  AlertTriangle,
  CheckCircle,
  SlidersHorizontal,
  BarChart3,
  LineChart,
  Target,
  FileText,
  Calendar,
  Download,
  Brain,
  TrendingUp,
  Search as SearchIcon,
  Eye,
  Sparkles,
  Users,
  BellRing,
  Cog,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    label: 'Main',
    icon: <LayoutDashboard size={18} />,
    children: [
      { label: 'Dashboard Overview', href: '/', icon: <LayoutDashboard size={16} /> },
      { label: 'Command Center', href: '/command-center', icon: <Monitor size={16} /> },
      { label: 'Multi-Camera View', href: '/multi-camera', icon: <Video size={16} /> },
    ],
  },
  {
    label: 'Production',
    icon: <Package size={18} />,
    children: [
      { label: 'Fresh Products', href: '/production/fresh', icon: <Beef size={16} /> },
      { label: 'Frozen Products', href: '/production/frozen', icon: <Snowflake size={16} /> },
      { label: 'SKU Management', href: '/production/sku', icon: <Tags size={16} /> },
    ],
  },
  {
    label: 'Rack Management',
    icon: <Box size={18} />,
    children: [
      { label: 'Live Rack Status', href: '/racks/live', icon: <Activity size={16} /> },
      { label: 'Rack History', href: '/racks/history', icon: <History size={16} /> },
      { label: 'Configuration', href: '/racks/config', icon: <SettingsIcon size={16} /> },
    ],
  },
  {
    label: 'Alerts & Quality',
    icon: <Bell size={18} />,
    children: [
      { label: 'Active Alerts', href: '/alerts/active', icon: <AlertTriangle size={16} /> },
      { label: 'Alert History', href: '/alerts/history', icon: <History size={16} /> },
      { label: 'Quality Control', href: '/alerts/quality', icon: <CheckCircle size={16} /> },
      { label: 'Threshold Settings', href: '/alerts/thresholds', icon: <SlidersHorizontal size={16} /> },
    ],
  },
  {
    label: 'Analytics & Reports',
    icon: <BarChart3 size={18} />,
    children: [
      { label: 'Production Analytics', href: '/analytics/production', icon: <BarChart3 size={16} /> },
      { label: 'Performance Metrics', href: '/analytics/performance', icon: <LineChart size={16} /> },
      { label: 'OEE Dashboard', href: '/analytics/oee', icon: <Target size={16} /> },
      { label: 'Daily Reports', href: '/reports/daily', icon: <FileText size={16} /> },
      { label: 'Weekly Reports', href: '/reports/weekly', icon: <Calendar size={16} /> },
      { label: 'Export Center', href: '/reports/export', icon: <Download size={16} /> },
    ],
  },
  {
    label: 'AI Insights',
    icon: <Brain size={18} />,
    children: [
      { label: 'AI Predictions', href: '/ai/predictions', icon: <TrendingUp size={16} /> },
      { label: 'Anomaly Detection', href: '/ai/anomaly', icon: <SearchIcon size={16} /> },
      { label: 'Trend Analysis', href: '/ai/trends', icon: <Eye size={16} /> },
      { label: 'Recommendations', href: '/ai/recommendations', icon: <Sparkles size={16} /> },
    ],
  },
  {
    label: 'Settings',
    icon: <Cog size={18} />,
    children: [
      { label: 'User Management', href: '/settings/users', icon: <Users size={16} /> },
      { label: 'Notifications', href: '/settings/notifications', icon: <BellRing size={16} /> },
      { label: 'System Settings', href: '/settings/system', icon: <Cog size={16} /> },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<string[]>(['Main', 'Production', 'Alerts & Quality']);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSection = (label: string) => {
    setExpandedSections((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => pathname === href;

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-50 flex flex-col',
        isCollapsed ? 'w-[70px]' : 'w-[260px]'
      )}
    >
      {/* Logo Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Entaj" width={40} height={40} className="object-contain" />
            <div>
              <h1 className="text-lg font-bold text-[#8822d4]">ENTAJ</h1>
              <p className="text-[10px] text-gray-500">Analytics Dashboard</p>
            </div>
          </div>
        )}
        {isCollapsed && (
          <Image src="/logo.png" alt="Entaj" width={36} height={36} className="object-contain mx-auto" />
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
        >
          {isCollapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navItems.map((section) => (
          <div key={section.label} className="mb-2">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.label)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-[#f3e8ff] text-gray-700',
                isCollapsed && 'justify-center'
              )}
            >
              <span className="text-[#8822d4]">{section.icon}</span>
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left">{section.label}</span>
                  {section.children && (
                    <span className="text-gray-400">
                      {expandedSections.includes(section.label) ? (
                        <ChevronDown size={14} />
                      ) : (
                        <ChevronRight size={14} />
                      )}
                    </span>
                  )}
                </>
              )}
            </button>

            {/* Section Children */}
            {!isCollapsed && section.children && expandedSections.includes(section.label) && (
              <div className="ml-4 mt-1 space-y-0.5">
                {section.children.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href || '/'}
                    className={cn(
                      'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all',
                      isActive(item.href || '/')
                        ? 'bg-[#8822d4] text-white font-medium'
                        : 'text-gray-600 hover:bg-[#f3e8ff] hover:text-[#8822d4]'
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8822d4] to-[#d599f1] flex items-center justify-center text-white font-semibold">
              AH
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Ahmed Hassan</p>
              <p className="text-xs text-gray-500">Operations Manager</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
