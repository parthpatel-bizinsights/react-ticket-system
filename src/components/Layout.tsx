import DashboardHeader from "@/components/Header";
import { DashboardSidebar } from "@/components/Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/slice/session.slice";

export default function DashboardLayout() {
  const { user } = useAuth();
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const dispatch = useAppDispatch();

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <DashboardHeader
        title="Admin Dashboard"
        user={user}
        onLogout={dispatch(logout())}
        onToggleSidebar={() => setSidebarVisible(!sidebarVisible)}
      />

      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar visible={sidebarVisible} showticketbutton={true} />
        <div className="flex-1 overflow-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
