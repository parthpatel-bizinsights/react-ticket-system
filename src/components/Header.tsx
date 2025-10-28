import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DashboardHeader({
  title,
  user,
  onLogout,
  onToggleSidebar,
}) {
  const navigate = useNavigate();
  return (
    <div className="bg-white border-b p-4">
      <div className="flex items-center justify-between gap-2">
        {/* Menu Button (always visible for unified behavior) */}
        <Button variant="ghost" size="sm" onClick={onToggleSidebar}>
          <Menu className="h-5 w-5 text-gray-700" />
        </Button>

        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
        </div>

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
  );
}
