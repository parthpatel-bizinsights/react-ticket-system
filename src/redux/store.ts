import { configureStore } from "@reduxjs/toolkit";
import sessionReducer from "./slice/session.slice";
import notificationReducer from "./slice/notification.slice"
import loadingReducer  from "./slice/loader.slice";
import ticketReducer from "./slice/ticket.slice"

export const store = configureStore({
  reducer: {
    session: sessionReducer,
    notification : notificationReducer,
    loading : loadingReducer,
    tickets : ticketReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
