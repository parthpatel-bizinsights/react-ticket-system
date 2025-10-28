import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SessionState {
  isAuthenticated: boolean;
  user: any | null;
  token: string | null;
}

const userFromStorage = localStorage.getItem("user");
const tokenFromStorage = localStorage.getItem("token");
console.log(userFromStorage);


const initialState: SessionState = {
  isAuthenticated: tokenFromStorage ? true : false,
  user: userFromStorage ? JSON.parse(userFromStorage) : null,
  token: tokenFromStorage,
};

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{
        user: any;
        token: string;
      }>
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;

      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      console.log("Loging out")
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = sessionSlice.actions;
export default sessionSlice.reducer;
