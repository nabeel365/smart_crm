import React from 'react';
import { OverviewCards } from '@/components/dashboard/OverviewCards';
import { Charts } from '@/components/dashboard/Charts';

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
      </div>
      
      <OverviewCards />
      <Charts />
    </div>
  );
}
