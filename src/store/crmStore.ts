import { create } from 'zustand';

export type LeadStatus = 'New Lead' | 'Contacted' | 'Interested' | 'Converted';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: LeadStatus;
  value: number;
  dateAdded: string;
  lastContact: string;
  notes: string;
  source: string;
}

export interface Activity {
  id: string;
  leadId: string;
  type: 'Call' | 'Meeting' | 'Email' | 'Note';
  date: string;
  description: string;
  completed: boolean;
}

export interface Appointment {
  id: string;
  leadId: string;
  title: string;
  date: string;
  time: string;
  duration: number; // in minutes
}

interface CRMState {
  leads: Lead[];
  activities: Activity[];
  appointments: Appointment[];
  isAddLeadModalOpen: boolean;
  
  addLead: (lead: Omit<Lead, 'id'>) => void;
  updateLead: (id: string, data: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  updateActivity: (id: string, data: Partial<Activity>) => void;
  
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  
  openAddLeadModal: () => void;
  closeAddLeadModal: () => void;
}

// Initial dummy data
const initialLeads: Lead[] = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', phone: '555-0101', company: 'Tech Corp', status: 'New Lead', value: 5000, dateAdded: '2026-04-25', lastContact: '2026-04-25', notes: 'Interested in premium package', source: 'Website' },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0102', company: 'Design Co', status: 'Contacted', value: 3000, dateAdded: '2026-04-20', lastContact: '2026-04-28', notes: 'Emailed brochure', source: 'Referral' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0103', company: 'StartUp Inc', status: 'Interested', value: 8000, dateAdded: '2026-04-15', lastContact: '2026-04-27', notes: 'Wants a demo next week', source: 'Cold Call' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', phone: '555-0104', company: 'Amazonia', status: 'Converted', value: 12000, dateAdded: '2026-04-01', lastContact: '2026-04-29', notes: 'Signed contract', source: 'Conference' },
  { id: '5', name: 'Evan Wright', email: 'evan@example.com', phone: '555-0105', company: 'Builders LLC', status: 'New Lead', value: 4500, dateAdded: '2026-04-28', lastContact: '2026-04-28', notes: '', source: 'Facebook Ads' },
  { id: '6', name: 'Fiona Gallagher', email: 'fiona@example.com', phone: '555-0106', company: 'South Side Pub', status: 'Contacted', value: 2000, dateAdded: '2026-04-22', lastContact: '2026-04-26', notes: 'Called and left voicemail', source: 'Website' },
];

export const useCRMStore = create<CRMState>((set) => ({
  leads: initialLeads,
  isAddLeadModalOpen: false,
  activities: [
    { id: '1', leadId: '1', type: 'Call', date: '2026-04-30', description: 'Initial discovery call', completed: false },
    { id: '2', leadId: '3', type: 'Meeting', date: '2026-05-02', description: 'Product demo', completed: false },
  ],
  appointments: [
    { id: '1', leadId: '3', title: 'Product Demo', date: '2026-05-02', time: '14:00', duration: 60 },
  ],
  
  openAddLeadModal: () => set({ isAddLeadModalOpen: true }),
  closeAddLeadModal: () => set({ isAddLeadModalOpen: false }),
  
  addLead: (lead) => set((state) => ({
    leads: [...state.leads, { ...lead, id: Math.random().toString(36).substr(2, 9) }]
  })),
  
  updateLead: (id, data) => set((state) => ({
    leads: state.leads.map(lead => lead.id === id ? { ...lead, ...data } : lead)
  })),
  
  deleteLead: (id) => set((state) => ({
    leads: state.leads.filter(lead => lead.id !== id),
    activities: state.activities.filter(act => act.leadId !== id),
    appointments: state.appointments.filter(app => app.leadId !== id),
  })),
  
  updateLeadStatus: (id, status) => set((state) => ({
    leads: state.leads.map(lead => lead.id === id ? { ...lead, status } : lead)
  })),
  
  addActivity: (activity) => set((state) => ({
    activities: [...state.activities, { ...activity, id: Math.random().toString(36).substr(2, 9) }]
  })),
  
  updateActivity: (id, data) => set((state) => ({
    activities: state.activities.map(act => act.id === id ? { ...act, ...data } : act)
  })),
  
  addAppointment: (appointment) => set((state) => ({
    appointments: [...state.appointments, { ...appointment, id: Math.random().toString(36).substr(2, 9) }]
  })),
}));
