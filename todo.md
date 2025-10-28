# Support Ticketing System - MVP Implementation

## Core Files to Create:

1. **src/pages/Index.tsx** - Main ticketing dashboard with split layout
2. **src/components/TicketList.tsx** - Left panel with ticket list, search, filters
3. **src/components/TicketChat.tsx** - Right panel with chat interface
4. **src/components/NewTicketDialog.tsx** - Modal for creating new tickets
5. **src/types/ticket.ts** - TypeScript interfaces for tickets and messages
6. **src/hooks/useTickets.ts** - Custom hook for ticket management
7. **src/lib/mockData.ts** - Sample ticket data for demo
8. **index.html** - Update title to "Support Ticketing System"

## Key Features:
- Split screen layout (30% left, 70% right)
- Responsive design with mobile collapse
- WhatsApp-style chat interface
- Priority badges (High/Medium/Low)
- Status filters (Open/Answered/Closed)
- Search functionality
- New ticket creation
- Admin view capabilities
- Message timestamps
- Professional styling with shadcn/ui components

## Implementation Order:
1. Create types and mock data
2. Build ticket list component
3. Build chat component
4. Create new ticket dialog
5. Implement main dashboard layout
6. Add responsive behavior
7. Update page title