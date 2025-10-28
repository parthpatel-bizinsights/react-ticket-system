import type { RouteObject } from "react-router-dom";
import App from "@/App";
import NotFoundPage from "@/pages/NotFound";
import { superadminRoutes } from "@/modules/superadmin/superadmin.routes";
import LoginScreen from "@/components/LoginScreen";
import UserDashboard from "@/components/UserDashboard";
import AdminDashboard from "@/modules/superadmin/pages/AdminDashboard";

export const indexRoutes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      ...superadminRoutes,
      {
        path: "auth/login",
        element: <LoginScreen />,
      },
      {
        path: "client/dashboard",
        element: <UserDashboard />,
      },
      {
        path: "admin/dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];
