import { cn } from "@/lib/utils";
import TicketList from "@/components/TicketList";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setSelectedTicket,
  setSearchQuery,
  setStatusFilter,
} from "@/redux/slice/ticket.slice";

export function DashboardSidebar({ visible, showticketbutton }) {
  const dispatch = useAppDispatch();
  const { tickets, selectedTicketId, searchQuery, statusFilter } =
    useAppSelector((state) => state.tickets);
  return (
    <div
      className={cn(
        "transition-all bg-white border-r h-full flex-shrink-0",
        visible ? "w-[400px]" : "w-0 overflow-hidden"
      )}
    >
      <TicketList
        tickets={tickets}
        selectedTicketId={selectedTicketId}
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        onTicketSelect={(id) => {
          console.log(id);
          dispatch(setSelectedTicket(id));
        }}
        onSearchChange={(val) => dispatch(setSearchQuery(val))}
        onStatusFilterChange={(val) => dispatch(setStatusFilter(val))}
        showNewTicketButton={showticketbutton}
      />
    </div>
  );
}
