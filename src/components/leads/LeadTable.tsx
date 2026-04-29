"use client";

import React from 'react';
import { useCRMStore, LeadStatus } from '@/store/crmStore';
import { MoreVertical, Mail, Phone, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const statusColors: Record<LeadStatus, string> = {
  'New Lead': 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'Contacted': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'Interested': 'bg-purple-50 text-purple-700 ring-purple-600/20',
  'Converted': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
};

export function LeadTable() {
  const { leads } = useCRMStore();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 bg-gray-50/50 uppercase border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-medium">Lead Info</th>
              <th className="px-6 py-4 font-medium">Contact</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Value</th>
              <th className="px-6 py-4 font-medium">Last Contact</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead, index) => (
              <motion.tr 
                key={lead.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-gray-50/50 transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 flex items-center justify-center text-blue-700 font-semibold mr-3 shrink-0">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{lead.company}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center text-gray-600">
                      <Mail className="w-3.5 h-3.5 mr-2 text-gray-400" />
                      {lead.email}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-3.5 h-3.5 mr-2 text-gray-400" />
                      {lead.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
                    statusColors[lead.status]
                  )}>
                    {lead.status === 'Converted' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">
                    ${lead.value.toLocaleString()}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500">
                  <div className="flex items-center">
                    <CalendarIcon className="w-3.5 h-3.5 mr-2 text-gray-400" />
                    {new Date(lead.lastContact).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
