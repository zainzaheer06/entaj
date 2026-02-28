// Demo data for Entaj Dashboard

// Fresh SKUs
export const freshSKUs = [
  { id: 'F-001', name: 'Fresh Chicken Breast', category: 'Fresh', count: 450, target: 500 },
  { id: 'F-002', name: 'Fresh Chicken Wings', category: 'Fresh', count: 320, target: 400 },
  { id: 'F-003', name: 'Fresh Chicken Thighs', category: 'Fresh', count: 430, target: 450 },
  { id: 'F-004', name: 'Fresh Whole Chicken', category: 'Fresh', count: 280, target: 300 },
  { id: 'F-005', name: 'Fresh Drumsticks', category: 'Fresh', count: 360, target: 400 },
];

// Frozen SKUs
export const frozenSKUs = [
  { id: 'Z-001', name: 'Frozen Chicken Breast', category: 'Frozen', count: 380, target: 400 },
  { id: 'Z-002', name: 'Frozen Chicken Wings', category: 'Frozen', count: 290, target: 350 },
  { id: 'Z-003', name: 'Frozen Drumsticks', category: 'Frozen', count: 580, target: 600 },
  { id: 'Z-004', name: 'Frozen Whole Chicken', category: 'Frozen', count: 420, target: 450 },
  { id: 'Z-005', name: 'Frozen Mixed Parts', category: 'Frozen', count: 310, target: 350 },
];

// Rack data
export const generateRacks = () => {
  const racks = [];
  for (let i = 1; i <= 24; i++) {
    const count = Math.floor(Math.random() * 5) + 8; // 8-12 packets
    const status = count === 12 ? 'complete' : count >= 11 ? 'warning' : 'alert';
    racks.push({
      id: i,
      count,
      status,
      sku: Math.random() > 0.5 ? freshSKUs[Math.floor(Math.random() * freshSKUs.length)].id : frozenSKUs[Math.floor(Math.random() * frozenSKUs.length)].id,
      timestamp: new Date(Date.now() - Math.random() * 3600000),
    });
  }
  return racks;
};

// Alerts data
export const alerts = [
  { id: 1, rackId: 4, count: 8, sku: 'F-001', time: new Date(Date.now() - 300000), status: 'active' as const, type: 'under-fill' as const },
  { id: 2, rackId: 12, count: 10, sku: 'Z-003', time: new Date(Date.now() - 900000), status: 'resolved' as const, type: 'under-fill' as const },
  { id: 3, rackId: 7, count: 9, sku: 'F-002', time: new Date(Date.now() - 1500000), status: 'resolved' as const, type: 'under-fill' as const },
  { id: 4, rackId: 18, count: 11, sku: 'Z-001', time: new Date(Date.now() - 2100000), status: 'resolved' as const, type: 'warning' as const },
  { id: 5, rackId: 3, count: 7, sku: 'F-004', time: new Date(Date.now() - 2700000), status: 'resolved' as const, type: 'under-fill' as const },
  { id: 6, rackId: 21, count: 10, sku: 'Z-002', time: new Date(Date.now() - 3300000), status: 'active' as const, type: 'under-fill' as const },
  { id: 7, rackId: 9, count: 8, sku: 'F-003', time: new Date(Date.now() - 3900000), status: 'resolved' as const, type: 'under-fill' as const },
  { id: 8, rackId: 15, count: 11, sku: 'Z-004', time: new Date(Date.now() - 4500000), status: 'resolved' as const, type: 'warning' as const },
];

// Hourly production data
export const hourlyProduction = [
  { hour: '6 AM', fresh: 120, frozen: 95 },
  { hour: '7 AM', fresh: 180, frozen: 150 },
  { hour: '8 AM', fresh: 220, frozen: 200 },
  { hour: '9 AM', fresh: 250, frozen: 230 },
  { hour: '10 AM', fresh: 280, frozen: 260 },
  { hour: '11 AM', fresh: 260, frozen: 240 },
  { hour: '12 PM', fresh: 200, frozen: 180 },
  { hour: '1 PM', fresh: 240, frozen: 220 },
  { hour: '2 PM', fresh: 270, frozen: 250 },
  { hour: '3 PM', fresh: 290, frozen: 270 },
  { hour: '4 PM', fresh: 250, frozen: 230 },
  { hour: '5 PM', fresh: 180, frozen: 160 },
];

// Weekly production data
export const weeklyProduction = [
  { day: 'Mon', fresh: 2400, frozen: 2100, alerts: 12 },
  { day: 'Tue', fresh: 2600, frozen: 2300, alerts: 8 },
  { day: 'Wed', fresh: 2500, frozen: 2400, alerts: 15 },
  { day: 'Thu', fresh: 2800, frozen: 2600, alerts: 6 },
  { day: 'Fri', fresh: 2700, frozen: 2500, alerts: 10 },
  { day: 'Sat', fresh: 2200, frozen: 2000, alerts: 5 },
  { day: 'Sun', fresh: 1800, frozen: 1600, alerts: 3 },
];

// Monthly trends
export const monthlyTrends = [
  { month: 'Aug', production: 45000, efficiency: 94.2, defects: 2.1 },
  { month: 'Sep', production: 48000, efficiency: 95.1, defects: 1.8 },
  { month: 'Oct', production: 52000, efficiency: 96.3, defects: 1.5 },
  { month: 'Nov', production: 55000, efficiency: 97.1, defects: 1.2 },
  { month: 'Dec', production: 58000, efficiency: 97.8, defects: 1.0 },
  { month: 'Jan', production: 62000, efficiency: 98.2, defects: 0.9 },
];

// AI Predictions
export const aiPredictions = [
  { 
    id: 1, 
    type: 'production', 
    title: 'Production Forecast', 
    prediction: 'Expected 15% increase in production next week based on current trends',
    confidence: 92,
    icon: 'trending-up'
  },
  { 
    id: 2, 
    type: 'maintenance', 
    title: 'Maintenance Alert', 
    prediction: 'Conveyor Belt #2 may need maintenance in 48 hours',
    confidence: 87,
    icon: 'tool'
  },
  { 
    id: 3, 
    type: 'quality', 
    title: 'Quality Improvement', 
    prediction: 'Defect rate trending down - on track to achieve 0.8% target',
    confidence: 95,
    icon: 'check-circle'
  },
  { 
    id: 4, 
    type: 'anomaly', 
    title: 'Pattern Detected', 
    prediction: 'Higher under-fill rates detected during shift changes',
    confidence: 89,
    icon: 'alert-triangle'
  },
];

// Recent activity
export const recentActivity = [
  { id: 1, action: 'Rack #15 completed', type: 'success', time: '2 min ago' },
  { id: 2, action: 'Alert resolved: Rack #12', type: 'info', time: '5 min ago' },
  { id: 3, action: 'SKU F-001 batch started', type: 'info', time: '8 min ago' },
  { id: 4, action: 'Under-fill alert: Rack #4', type: 'warning', time: '12 min ago' },
  { id: 5, action: 'Shift change: Team B started', type: 'info', time: '15 min ago' },
  { id: 6, action: 'Daily target 80% achieved', type: 'success', time: '20 min ago' },
];

// Dashboard stats
export const dashboardStats = {
  totalToday: 2450,
  totalTodayChange: 12.5,
  freshToday: 1200,
  freshTodayChange: 8.2,
  frozenToday: 1250,
  frozenTodayChange: 15.1,
  activeAlerts: 3,
  resolvedAlerts: 15,
  efficiency: 97.8,
  throughput: 145,
  fillRate: 97.7,
  defectRate: 2.3,
};

// Users for settings
export const users = [
  { id: 1, name: 'Ahmed Hassan', email: 'ahmed@entaj.com', role: 'Admin', status: 'online', lastActive: 'Now' },
  { id: 2, name: 'Sara Ali', email: 'sara@entaj.com', role: 'Supervisor', status: 'online', lastActive: '5 min ago' },
  { id: 3, name: 'Mohammed Omar', email: 'mohammed@entaj.com', role: 'Operator', status: 'offline', lastActive: '2 hours ago' },
  { id: 4, name: 'Fatima Khan', email: 'fatima@entaj.com', role: 'Operator', status: 'offline', lastActive: 'Yesterday' },
];

// Notification settings
export const notificationSettings = [
  { category: 'Critical Alerts', email: true, push: true, inApp: true, sound: true },
  { category: 'Quality Alerts', email: true, push: true, inApp: true, sound: false },
  { category: 'Production Updates', email: false, push: true, inApp: true, sound: false },
  { category: 'System Notifications', email: false, push: false, inApp: true, sound: false },
  { category: 'Daily Reports', email: true, push: false, inApp: true, sound: false },
];
