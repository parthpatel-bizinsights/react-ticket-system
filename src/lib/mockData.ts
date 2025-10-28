import { Ticket } from '@/types/ticket';

export const mockTickets: Ticket[] = [
  {
    id: '1',
    subject: 'Login Issues with New Account',
    description: 'Unable to login after creating new account. Getting "Invalid credentials" error.',
    category: 'System Issue',
    priority: 'High',
    status: 'Open',
    employeeName: 'John Smith',
    employeeEmail: 'john.smith@company.com',
    createdAt: new Date('2024-01-15T09:30:00'),
    updatedAt: new Date('2024-01-15T14:45:00'),
    messages: [
      {
        id: 'm1',
        content: 'Hi, I created a new account yesterday but I cannot login. I keep getting an "Invalid credentials" error even though I\'m sure my password is correct.',
        timestamp: new Date('2024-01-15T09:30:00'),
        isAdmin: false,
        senderName: 'John Smith'
      },
      {
        id: 'm2',
        content: 'Hello John, thank you for contacting support. I can see your account was created successfully. Let me check the login logs for any issues.',
        timestamp: new Date('2024-01-15T11:15:00'),
        isAdmin: true,
        senderName: 'Support Team'
      },
      {
        id: 'm3',
        content: 'I found the issue. There was a temporary sync problem with our authentication service. Please try logging in again now.',
        timestamp: new Date('2024-01-15T14:45:00'),
        isAdmin: true,
        senderName: 'Support Team'
      }
    ]
  },
  {
    id: '2',
    subject: 'Feature Request: Dark Mode',
    description: 'Would love to have a dark mode option for the dashboard.',
    category: 'Feature Request',
    priority: 'Low',
    status: 'Answered',
    employeeName: 'Sarah Johnson',
    employeeEmail: 'sarah.j@company.com',
    createdAt: new Date('2024-01-14T16:20:00'),
    updatedAt: new Date('2024-01-14T17:30:00'),
    messages: [
      {
        id: 'm4',
        content: 'Hi! I really love using the platform, but I work late hours and would appreciate a dark mode option. Is this something you\'re considering?',
        timestamp: new Date('2024-01-14T16:20:00'),
        isAdmin: false,
        senderName: 'Sarah Johnson'
      },
      {
        id: 'm5',
        content: 'Hi Sarah, thank you for the suggestion! Dark mode is actually on our roadmap for Q2 2024. We\'ll keep you updated on the progress.',
        timestamp: new Date('2024-01-14T17:30:00'),
        isAdmin: true,
        senderName: 'Support Team'
      }
    ]
  },
  {
    id: '3',
    subject: 'Billing Question - Invoice #12345',
    description: 'Question about charges on my latest invoice.',
    category: 'Billing Issue',
    priority: 'Medium',
    status: 'Closed',
    employeeName: 'Mike Chen',
    employeeEmail: 'mike.chen@company.com',
    createdAt: new Date('2024-01-13T10:15:00'),
    updatedAt: new Date('2024-01-13T15:20:00'),
    messages: [
      {
        id: 'm6',
        content: 'I received invoice #12345 and there are some charges I don\'t recognize. Can you help me understand what these are for?',
        timestamp: new Date('2024-01-13T10:15:00'),
        isAdmin: false,
        senderName: 'Mike Chen'
      },
      {
        id: 'm7',
        content: 'Hi Mike, I\'ve reviewed your invoice. The additional charges are for the premium features you activated on January 5th. I\'ll send you a detailed breakdown via email.',
        timestamp: new Date('2024-01-13T13:45:00'),
        isAdmin: true,
        senderName: 'Billing Team'
      },
      {
        id: 'm8',
        content: 'Perfect, that makes sense now. Thank you for the clarification!',
        timestamp: new Date('2024-01-13T15:20:00'),
        isAdmin: false,
        senderName: 'Mike Chen'
      }
    ]
  },
  {
    id: '4',
    subject: 'API Integration Help',
    description: 'Need assistance with REST API integration for our mobile app.',
    category: 'Service Issue',
    priority: 'High',
    status: 'Open',
    employeeName: 'Lisa Wang',
    employeeEmail: 'lisa.wang@company.com',
    createdAt: new Date('2024-01-16T08:00:00'),
    updatedAt: new Date('2024-01-16T08:00:00'),
    messages: [
      {
        id: 'm9',
        content: 'Hi, we\'re trying to integrate your REST API into our mobile application but we\'re getting 401 errors. We\'ve followed the documentation but something isn\'t working correctly.',
        timestamp: new Date('2024-01-16T08:00:00'),
        isAdmin: false,
        senderName: 'Lisa Wang'
      }
    ]
  },
  {
    id: '5',
    subject: 'Password Reset Not Working',
    description: 'Password reset emails are not being received.',
    category: 'System Issue',
    priority: 'Medium',
    status: 'Answered',
    employeeName: 'David Brown',
    employeeEmail: 'david.brown@company.com',
    createdAt: new Date('2024-01-12T14:30:00'),
    updatedAt: new Date('2024-01-12T16:45:00'),
    messages: [
      {
        id: 'm10',
        content: 'I tried to reset my password but I\'m not receiving the reset email. I\'ve checked my spam folder too.',
        timestamp: new Date('2024-01-12T14:30:00'),
        isAdmin: false,
        senderName: 'David Brown'
      },
      {
        id: 'm11',
        content: 'Hi David, I can see the emails were sent but they might be blocked by your email provider. I\'ve manually reset your password and sent you the new credentials via a different method.',
        timestamp: new Date('2024-01-12T16:45:00'),
        isAdmin: true,
        senderName: 'Support Team'
      }
    ]
  }
];