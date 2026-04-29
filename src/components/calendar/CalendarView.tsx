"use client";

import React, { useState } from 'react';
import { useCRMStore } from '@/store/crmStore';
import { format, addDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import { ChevronLeft, ChevronRight, Clock, Video, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function CalendarView() {
  const { appointments, leads } = useCRMStore();
  const [currentDate, setCurrentDate] = useState(new Date());

  const startDate = startOfWeek(currentDate, { weekStartsOn: 1 }); // Start on Monday
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));

  const handlePrevWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const handleNextWeek = () => setCurrentDate(addWeeks(currentDate, 1));

  const hours = Array.from({ length: 11 }).map((_, i) => i + 8); // 8 AM to 6 PM

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-12rem)]">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <h2 className="text-lg font-semibold text-gray-900">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handlePrevWeek}
            className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1.5 rounded-lg hover:bg-gray-200 text-gray-600 text-sm font-medium transition-colors"
          >
            Today
          </button>
          <button 
            onClick={handleNextWeek}
            className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="min-w-[800px]">
          {/* Header Row */}
          <div className="grid grid-cols-8 border-b border-gray-100 bg-white sticky top-0 z-10">
            <div className="p-4 text-center text-xs font-medium text-gray-500 border-r border-gray-100">
              Time
            </div>
            {weekDays.map((day, idx) => (
              <div 
                key={idx} 
                className={`p-4 text-center border-r border-gray-100 ${
                  format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd') 
                    ? 'bg-blue-50/50' 
                    : ''
                }`}
              >
                <div className={`text-xs font-medium mb-1 ${
                  format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd') 
                    ? 'text-blue-600' 
                    : 'text-gray-500'
                }`}>
                  {format(day, 'EEE')}
                </div>
                <div className={`text-lg font-semibold ${
                  format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd') 
                    ? 'text-blue-700' 
                    : 'text-gray-900'
                }`}>
                  {format(day, 'd')}
                </div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          {hours.map((hour) => (
            <div key={hour} className="grid grid-cols-8 border-b border-gray-50">
              <div className="p-3 text-center text-xs font-medium text-gray-400 border-r border-gray-100 bg-gray-50/30">
                {format(new Date().setHours(hour, 0), 'h a')}
              </div>
              {weekDays.map((day, idx) => {
                const dayStr = format(day, 'yyyy-MM-dd');
                const hourStr = `${hour.toString().padStart(2, '0')}:00`;
                
                // Find appointments for this slot
                const slotAppointments = appointments.filter(
                  app => app.date === dayStr && app.time === hourStr
                );

                return (
                  <div key={idx} className="p-2 border-r border-gray-100 min-h-[80px] relative group hover:bg-gray-50 transition-colors">
                    {slotAppointments.map((app) => {
                      const lead = leads.find(l => l.id === app.leadId);
                      return (
                        <motion.div 
                          key={app.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute inset-x-2 top-2 bg-blue-100 border border-blue-200 rounded-lg p-2 z-10 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                          style={{ height: `${(app.duration / 60) * 80 - 16}px` }}
                        >
                          <div className="text-xs font-semibold text-blue-800 truncate">{app.title}</div>
                          <div className="text-[10px] text-blue-600 truncate mt-0.5">{lead?.name}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
