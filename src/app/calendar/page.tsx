import React from 'react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { Plus } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar & Booking</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your appointments, meetings, and follow-ups.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-blue-500/30">
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </button>
      </div>
      
      <div className="flex-1">
        <CalendarView />
      </div>
    </div>
  );
}
