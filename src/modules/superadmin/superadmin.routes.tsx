import { Navigate, type RouteObject } from "react-router-dom";
import Superadmin from "./Superadmin";
import AdminDashboard from "./pages/AdminDashboard";

export const superadminRoutes: RouteObject[] = [
  {
    path: "/superadmin",
    element: <Superadmin />,
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
    ],
  },
];
