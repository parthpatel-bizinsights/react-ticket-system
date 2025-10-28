import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface NotificationState {
  message: string | string[] | null;
  type: "success" | "error" | "info" | "warning" | null;
  isVisible: boolean;
}

const initialState: NotificationState = {
  message: null,
  type: null,
  isVisible: false,
};

export const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    showNotification: (
      state,
      action: PayloadAction<{
        message: NotificationState["message"];
        type: NotificationState["type"];
      }>
    ) => {
      state.message = action.payload.message;
      state.type = action.payload.type;
      state.isVisible = true;
    },
    hideNotification: (state) => {
      state.message = null;
      state.type = null;
      state.isVisible = false;
    },
  },
});

export const { showNotification, hideNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
