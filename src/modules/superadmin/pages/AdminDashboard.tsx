import { useState } from "react";

import TicketChat from "@/components/TicketChat";
import { useAuth } from "@/contexts/AuthContext";
import { useTickets } from "@/hooks/useTickets";
import { BarChart3, Clock, Users, CheckCircle, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DashboardHeader from "@/components/Header";
import { DashboardSidebar } from "@/components/Sidebar";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logout } from "@/redux/slice/session.slice";

export default function AdminDashboard() {
  const { user } = useAuth();
  const {
    selectedTicket,
    selectedTicketId,
    searchQuery,
    statusFilter,
    setSelectedTicketId,
    setSearchQuery,
    setStatusFilter,
    addMessage,
    updateTicketStatus,
    deleteTicket,
  } = useTickets();

  const ticket = useAppSelector((state) => state.tickets);

  const tickets = ticket.tickets.filter(
    (t) => t.id === ticket.selectedTicketId
  );

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const dispatch = useAppDispatch();

  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Open").length,
    answered: tickets.filter((t) => t.status === "Answered").length,
    closed: tickets.filter((t) => t.status === "Closed").length,
    highPriority: tickets.filter((t) => t.priority === "High").length,
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <DashboardHeader
        title="Admin Dashboard"
        user={user}
        onLogout={dispatch(logout())}
        onToggleSidebar={() => setSidebarVisible(!sidebarVisible)}
      />

      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar visible={sidebarVisible} showticketbutton={false} />

        {/* ✅ Right panel */}
        <div className="flex-1 overflow-hidden">
          <div className="p-4 bg-white border-b">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { title: "Total", icon: <BarChart3 />, value: stats.total },
                {
                  title: "Open",
                  icon: <Clock />,
                  value: stats.open,
                  color: "text-blue-600",
                },
                {
                  title: "Answered",
                  icon: <Users />,
                  value: stats.answered,
                  color: "text-green-600",
                },
                { title: "Closed", icon: <CheckCircle />, value: stats.closed },
                {
                  title: "High Priority",
                  icon: <X />,
                  value: stats.highPriority,
                  color: "text-red-600",
                },
              ].map((item, idx) => (
                <Card key={idx}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      {item.icon}
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className={`text-2xl font-bold ${item.color ?? ""}`}>
                      {item.value}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <TicketChat
            ticket={selectedTicket}
            onSendMessage={(msg) =>
              selectedTicketId && addMessage(selectedTicketId, msg, true)
            }
            onUpdateStatus={(status) =>
              selectedTicketId && updateTicketStatus(selectedTicketId, status)
            }
            onDeleteTicket={() =>
              selectedTicketId && deleteTicket(selectedTicketId)
            }
            isAdmin={true}
          />
        </div>
      </div>
    </div>
  );
}
