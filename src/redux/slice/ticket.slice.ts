import { mockTickets } from "@/lib/mockData";
import { TicketStatus } from "@/types/ticket";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TicketState {
  tickets: any[];
  selectedTicketId: string | null;
  searchQuery: string;
  statusFilter: TicketStatus | "All";
}

const initialState: TicketState = {
  tickets: mockTickets,
  selectedTicketId: null,
  searchQuery: "",
  statusFilter: "All",
};

const ticketSlice = createSlice({
  name: "tickets",
  initialState,
  reducers: {
    setTickets: (state, action: PayloadAction<any[]>) => {
      state.tickets = action.payload;
    },
    setSelectedTicket: (state, action: PayloadAction<string | null>) => {
      state.selectedTicketId = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<TicketStatus | "All">) => {
      state.statusFilter = action.payload;
    }
  }
});

export const {
  setTickets,
  setSelectedTicket,
  setSearchQuery,
  setStatusFilter,
} = ticketSlice.actions;

export default ticketSlice.reducer;
