"use client";

import React from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useCRMStore, LeadStatus } from '@/store/crmStore';
import { Phone, Mail, MoreHorizontal } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const columns: { id: LeadStatus; title: string; color: string }[] = [
  { id: 'New Lead', title: 'New Leads', color: 'bg-blue-500' },
  { id: 'Contacted', title: 'Contacted', color: 'bg-amber-500' },
  { id: 'Interested', title: 'Interested', color: 'bg-purple-500' },
  { id: 'Converted', title: 'Converted', color: 'bg-emerald-500' },
];

export function KanbanBoard() {
  const { leads, updateLeadStatus } = useCRMStore();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    updateLeadStatus(draggableId, destination.droppableId as LeadStatus);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 h-[calc(100vh-12rem)] overflow-x-auto pb-4">
        {columns.map((column) => {
          const columnLeads = leads.filter((lead) => lead.status === column.id);

          return (
            <div key={column.id} className="flex flex-col w-80 shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className={clsx('w-3 h-3 rounded-full', column.color)} />
                  <h3 className="font-semibold text-gray-700">{column.title}</h3>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
                    {columnLeads.length}
                  </span>
                </div>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={clsx(
                      'flex-1 bg-gray-50/50 rounded-2xl p-3 transition-colors border border-gray-100',
                      snapshot.isDraggingOver ? 'bg-gray-100/80' : ''
                    )}
                  >
                    <div className="space-y-3">
                      {columnLeads.map((lead, index) => (
                        <Draggable key={lead.id} draggableId={lead.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                ...provided.draggableProps.style,
                                opacity: snapshot.isDragging ? 0.9 : 1,
                              }}
                            >
                              <motion.div
                                layout
                                className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <div>
                                    <h4 className="font-medium text-gray-900">{lead.name}</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">{lead.company}</p>
                                  </div>
                                  <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreHorizontal className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="mt-3 flex items-center text-xs text-gray-500 space-x-3">
                                  <div className="flex items-center">
                                    <Phone className="w-3 h-3 mr-1" />
                                    {lead.phone}
                                  </div>
                                </div>
                                <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
                                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
                                    {lead.source}
                                  </span>
                                  <span className="text-sm font-semibold text-gray-900">
                                    ${lead.value.toLocaleString()}
                                  </span>
                                </div>
                              </motion.div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
