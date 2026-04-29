import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AddLeadModal } from '@/components/leads/AddLeadModal';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex font-sans text-slate-900">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
      <AddLeadModal />
    </div>
  );
}
