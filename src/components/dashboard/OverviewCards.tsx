"use client";

import React from 'react';
import { useCRMStore } from '@/store/crmStore';
import { Users, UserCheck, CalendarDays, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function OverviewCards() {
  const { leads, appointments } = useCRMStore();
  
  const totalLeads = leads.length;
  const convertedLeads = leads.filter(l => l.status === 'Converted').length;
  const conversionRate = totalLeads ? Math.round((convertedLeads / totalLeads) * 100) : 0;
  
  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.date === today).length;

  const cards = [
    {
      title: 'Total Leads',
      value: totalLeads,
      icon: Users,
      trend: '+12% from last month',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Converted',
      value: convertedLeads,
      icon: UserCheck,
      trend: '+5% from last month',
      color: 'bg-emerald-500',
      lightColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate}%`,
      icon: TrendingUp,
      trend: '+2% from last month',
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50',
      textColor: 'text-indigo-600'
    },
    {
      title: "Today's Meetings",
      value: todaysAppointments,
      icon: CalendarDays,
      trend: '2 pending',
      color: 'bg-amber-500',
      lightColor: 'bg-amber-50',
      textColor: 'text-amber-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.lightColor}`}>
              <card.icon className={`w-6 h-6 ${card.textColor}`} />
            </div>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{card.title}</h3>
            <div className="text-3xl font-bold text-gray-900">{card.value}</div>
            <p className="text-xs text-gray-400 mt-2 font-medium">{card.trend}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
