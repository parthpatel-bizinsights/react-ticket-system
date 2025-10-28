import { useState } from "react";
import { useTickets } from "@/hooks/useTickets";
import TicketList from "@/components/TicketList";
import TicketChat from "@/components/TicketChat";
import NewTicketDialog from "@/components/NewTicketDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import {
  LogOut,
  Plus,
  MessageSquare,
  Clock,
  CheckCircle,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const {
    tickets,
    selectedTicket,
    selectedTicketId,
    searchQuery,
    statusFilter,
    setSelectedTicketId,
    setSearchQuery,
    setStatusFilter,
    addMessage,
    createTicket,
  } = useTickets();

  const [showNewTicketDialog, setShowNewTicketDialog] = useState(false);
  const [showMobileList, setShowMobileList] = useState(true);

  // Filter tickets for current user (in real app, this would be server-side)
  const userTickets = tickets.filter(
    (ticket) =>
      ticket.employeeEmail === user?.email || ticket.employeeName === user?.name
  );

  // User-specific statistics
  const stats = {
    total: userTickets.length,
    open: userTickets.filter((t) => t.status === "Open").length,
    answered: userTickets.filter((t) => t.status === "Answered").length,
    closed: userTickets.filter((t) => t.status === "Closed").length,
  };

  const handleTicketSelect = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setShowMobileList(false);
  };

  const handleSendMessage = (content: string) => {
    if (selectedTicketId) {
      addMessage(selectedTicketId, content, false); // false = user message
    }
  };

  const handleCreateTicket = (
    subject: string,
    description: string,
    category:
      | "System Issue"
      | "Service Issue"
      | "Billing Issue"
      | "Feature Request"
      | "Other",
    priority: "Low" | "Medium" | "High"
  ) => {
    if (user) {
      createTicket(
        subject,
        description,
        category,
        priority,
        user.name,
        user.email
      );
    }
  };

  const handleBackToList = () => {
    setShowMobileList(true);
  };
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              My Support Tickets
            </h1>
            <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowNewTicketDialog(true)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              New Ticket
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/auth/login")}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* User Stats */}

      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b p-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">My Tickets</h2>
        {!showMobileList && selectedTicket && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleBackToList}
            className="gap-2"
          >
            <X className="h-4 w-4" />
            Back to List
          </Button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - User's Ticket List */}
        <div
          className={cn(
            "w-full lg:w-96 flex-shrink-0",
            !showMobileList && "hidden lg:block"
          )}
        >
          <TicketList
            tickets={userTickets}
            selectedTicketId={selectedTicketId}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            onTicketSelect={handleTicketSelect}
            onSearchChange={setSearchQuery}
            onStatusFilterChange={setStatusFilter}
            onNewTicket={() => setShowNewTicketDialog(true)}
            showNewTicketButton={true}
          />
        </div>

        {/* Right Panel - Chat */}
        <div className={cn("flex-1", showMobileList && "hidden lg:block")}>
          <div className="p-4 bg-white border-b">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    My Tickets
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-gray-600">Total submitted</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    Open
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.open}
                  </div>
                  <p className="text-xs text-gray-600">Awaiting response</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-green-600" />
                    Answered
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.answered}
                  </div>
                  <p className="text-xs text-gray-600">Support replied</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-gray-600" />
                    Closed
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-2xl font-bold text-gray-600">
                    {stats.closed}
                  </div>
                  <p className="text-xs text-gray-600">Resolved</p>
                </CardContent>
              </Card>
            </div>
          </div>
          <TicketChat
            ticket={selectedTicket}
            onSendMessage={handleSendMessage}
            onUpdateStatus={() => {}}
            onDeleteTicket={() => {}}
            isAdmin={false}
          />
        </div>
      </div>

      {/* New Ticket Dialog */}
      <NewTicketDialog
        open={showNewTicketDialog}
        onOpenChange={setShowNewTicketDialog}
        onCreateTicket={(subject, description, category, priority) =>
          handleCreateTicket(subject, description, category, priority)
        }
      />
    </div>
  );
}
