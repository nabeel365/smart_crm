"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Kanban, Calendar, BarChart2, Settings, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Leads', href: '/leads', icon: Users },
  { name: 'Pipeline', href: '/pipeline', icon: Kanban },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 hidden md:flex z-10">
      <div className="h-16 flex items-center px-6 border-b border-gray-100 mb-6">
        <Sparkles className="w-6 h-6 text-blue-600 mr-2" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
          Smart CRM
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={twMerge(
                clsx(
                  'flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                  isActive
                    ? 'bg-blue-50 text-blue-700 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )
              )}
            >
              <item.icon
                className={twMerge(
                  clsx(
                    'mr-3 w-5 h-5 transition-colors',
                    isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                  )
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <Link
          href="/settings"
          className="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
        >
          <Settings className="mr-3 w-5 h-5 text-gray-400 group-hover:text-gray-600" />
          Settings
        </Link>
        <div className="mt-4 flex items-center px-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-medium text-xs shadow-md">
            TA
          </div>
          <div className="ml-3 flex flex-col">
            <span className="text-sm font-medium text-gray-900 leading-none">Toufiq A.</span>
            <span className="text-xs text-gray-500 mt-1">Admin</span>
          </div>
        </div>
        <div className="mt-4 px-3 text-center">
          <p className="text-[10px] text-gray-400 font-medium tracking-wide">
            DESIGNED & DEVELOPED BY
          </p>
          <p className="text-xs text-gray-500 font-semibold mt-0.5">
            Nabeel Choudhuri
          </p>
        </div>
      </div>
    </aside>
  );
}
