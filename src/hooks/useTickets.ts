import { useState, useMemo } from 'react';
import { Ticket, TicketStatus, TicketCategory, Message } from '@/types/ticket';
import { mockTickets } from '@/lib/mockData';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All'>('All');

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch = 
        ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [tickets, searchQuery, statusFilter]);

  const selectedTicket = useMemo(() => {
    return tickets.find(ticket => ticket.id === selectedTicketId) || null;
  }, [tickets, selectedTicketId]);

  const addMessage = (ticketId: string, content: string, isAdmin: boolean = false) => {
    const newMessage: Message = {
      id: `m${Date.now()}`,
      content,
      timestamp: new Date(),
      isAdmin,
      senderName: isAdmin ? 'Support Team' : 'Employee'
    };

    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          messages: [...ticket.messages, newMessage],
          updatedAt: new Date(),
          status: isAdmin ? 'Answered' : 'Open'
        };
      }
      return ticket;
    }));
  };

  const createTicket = (
    subject: string, 
    description: string, 
    category: TicketCategory,
    priority: 'Low' | 'Medium' | 'High', 
    employeeName: string, 
    employeeEmail: string
  ) => {
    const newTicket: Ticket = {
      id: `ticket_${Date.now()}`,
      subject,
      description,
      category,
      priority,
      status: 'Open',
      employeeName,
      employeeEmail,
      createdAt: new Date(),
      updatedAt: new Date(),
      messages: [{
        id: `m${Date.now()}`,
        content: description,
        timestamp: new Date(),
        isAdmin: false,
        senderName: employeeName
      }]
    };

    setTickets(prev => [newTicket, ...prev]);
    setSelectedTicketId(newTicket.id);
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus) => {
    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, status, updatedAt: new Date() };
      }
      return ticket;
    }));
  };

  const deleteTicket = (ticketId: string) => {
    setTickets(prev => prev.filter(ticket => ticket.id !== ticketId));
    if (selectedTicketId === ticketId) {
      setSelectedTicketId(null);
    }
  };

  return {
    tickets: filteredTickets,
    selectedTicket,
    selectedTicketId,
    searchQuery,
    statusFilter,
    setSelectedTicketId,
    setSearchQuery,
    setStatusFilter,
    addMessage,
    createTicket,
    updateTicketStatus,
    deleteTicket
  };
};