export interface Message {
  id: string;
  content: string;
  timestamp: Date;
  isAdmin: boolean;
  senderName: string;
}

export type TicketCategory = 'System Issue' | 'Service Issue' | 'Billing Issue' | 'Feature Request' | 'Other';

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'Answered' | 'Closed';
  employeeName: string;
  employeeEmail: string;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
}

export type TicketStatus = 'Open' | 'Answered' | 'Closed';
export type TicketPriority = 'Low' | 'Medium' | 'High';