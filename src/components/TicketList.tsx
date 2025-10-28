import { Search, Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Ticket, TicketStatus } from "@/types/ticket";
import { cn } from "@/lib/utils";

interface TicketListProps {
  tickets: Ticket[];
  selectedTicketId: string | null;
  searchQuery: string;
  statusFilter: TicketStatus | "All";
  onTicketSelect: (ticketId: string) => void;
  onSearchChange: (query: string) => void;
  onStatusFilterChange: (status: TicketStatus | "All") => void;
  onNewTicket?: () => void;
  showNewTicketButton?: boolean;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "bg-red-100 text-red-800 border-red-200";
    case "Medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Low":
      return "bg-green-100 text-green-800 border-green-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Open":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "Answered":
      return "bg-green-100 text-green-800 border-green-200";
    case "Closed":
      return "bg-gray-100 text-gray-800 border-gray-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "System Issue":
      return "bg-red-50 text-red-700 border-red-200";
    case "Service Issue":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "Billing Issue":
      return "bg-purple-50 text-purple-700 border-purple-200";
    case "Feature Request":
      return "bg-green-50 text-green-700 border-green-200";
    case "Other":
      return "bg-gray-50 text-gray-700 border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } else if (days === 1) {
    return "Yesterday";
  } else if (days < 7) {
    return `${days} days ago`;
  } else {
    return date.toLocaleDateString();
  }
};

export default function TicketList({
  tickets,
  selectedTicketId,
  searchQuery,
  statusFilter,
  onTicketSelect,
  onSearchChange,
  onStatusFilterChange,
  onNewTicket,
  showNewTicketButton = true,
}: TicketListProps) {
  return (
    <div className="h-full flex flex-col bg-white border-r">
      {/* ✅ Top Navigation for Dashboard & Users */}
      <div className="border-b bg-gray-50 px-4 py-3 flex gap-3 items-center">
        <button className={cn("text-sm font-medium", "text-blue-600")}>
          🎫 My Tickets
        </button>

        <button className={cn("text-sm font-medium", "text-gray-500")}>
          👤 User Management
        </button>
      </div>
      {/* Header */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">My Tickets</h2>
          {showNewTicketButton && onNewTicket && (
            <Button onClick={onNewTicket} size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              New Ticket
            </Button>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filter */}
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-full">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Tickets</SelectItem>
            <SelectItem value="Open">Open</SelectItem>
            <SelectItem value="Answered">Answered</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Ticket List */}
      <div className="flex-1 overflow-y-auto">
        {tickets.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <p>No tickets found</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {tickets.map((ticket) => {
              const lastMessage = ticket.messages[ticket.messages.length - 1];
              const isSelected = ticket.id === selectedTicketId;

              return (
                <Card
                  key={ticket.id}
                  className={cn(
                    "p-3 cursor-pointer transition-all hover:bg-gray-50 border",
                    isSelected && "bg-blue-50 border-blue-200 shadow-sm"
                  )}
                  onClick={() => onTicketSelect(ticket.id)}
                >
                  <div className="space-y-2">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-sm text-gray-900 line-clamp-1">
                        {ticket.subject}
                      </h3>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {formatTime(ticket.updatedAt)}
                      </span>
                    </div>

                    {/* Employee Name */}
                    <p className="text-xs text-gray-600 font-medium">
                      {ticket.employeeName}
                    </p>

                    {/* Category */}
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs w-fit",
                        getCategoryColor(ticket.category)
                      )}
                    >
                      {ticket.category}
                    </Badge>

                    <p className="text-sm text-gray-600 line-clamp-2">
                      {lastMessage?.content || ticket.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs",
                          getPriorityColor(ticket.priority)
                        )}
                      >
                        {ticket.priority}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={cn("text-xs", getStatusColor(ticket.status))}
                      >
                        {ticket.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
