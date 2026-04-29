"use client";

import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useCRMStore } from '@/store/crmStore';

export function Header() {
  const { openAddLeadModal } = useCRMStore();

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads, tasks, or appointments..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800"
          />
        </div>
      </div>
      
      <div className="flex items-center ml-4 space-x-4">
        <button className="relative p-2 rounded-full hover:bg-gray-50 transition-colors text-gray-500 hover:text-gray-900">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button 
          onClick={openAddLeadModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm shadow-blue-500/30"
        >
          + New Lead
        </button>
      </div>
    </header>
  );
}
