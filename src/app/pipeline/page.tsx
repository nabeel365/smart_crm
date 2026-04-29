import React from 'react';
import { KanbanBoard } from '@/components/pipeline/KanbanBoard';

export default function PipelinePage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track your deals through different stages.</p>
        </div>
      </div>
      
      <div className="flex-1">
        <KanbanBoard />
      </div>
    </div>
  );
}
