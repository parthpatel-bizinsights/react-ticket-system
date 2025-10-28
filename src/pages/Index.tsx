import { useAuth } from "@/contexts/AuthContext";
import LoginScreen from "@/components/LoginScreen";
import AdminDashboard from "@/modules/superadmin/pages/AdminDashboard";
import UserDashboard from "@/components/UserDashboard";
import { Loader2 } from "lucide-react";

export default function Index() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  // Redirect based on user role
  if (user.role === "admin") {
    return <AdminDashboard />;
  } else {
    return <UserDashboard />;
  }
}
