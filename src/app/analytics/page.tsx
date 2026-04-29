import React from 'react';
import { Charts } from '@/components/dashboard/Charts';
import { OverviewCards } from '@/components/dashboard/OverviewCards';

export default function AnalyticsPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Detailed insights and performance metrics.</p>
        </div>
      </div>
      
      <OverviewCards />
      <div className="mt-8">
        <Charts />
      </div>
    </div>
  );
}
