import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, HelpCircle, User, Shield } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showDemo, setShowDemo] = useState(false);
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    const success = await login(email, password);

    console.log("Success", success);
    if (success?.role === "user") {
      navigate("/client/dashboard");
    } else if (success?.role === "admin") {
      console.log("wsnhddfuenf");

      navigate("/superadmin/dashboard");
    }
    if (!success) {
      setError("Invalid email or password");
    }
  };

  const handleDemoLogin = (role: "user" | "admin") => {
    if (role === "user") {
      setEmail("user@company.com");
      setPassword("user123");
    } else {
      setEmail("admin@company.com");
      setPassword("admin123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Support Portal
          </h1>
          <p className="text-gray-600">Sign in to access your tickets</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access the support system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Accounts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Demo Accounts
            </CardTitle>
            <CardDescription>
              Try the system with these demo accounts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => handleDemoLogin("user")}
              disabled={isLoading}
            >
              <User className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">Employee Account</div>
                <div className="text-sm text-gray-500">user@company.com</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => handleDemoLogin("admin")}
              disabled={isLoading}
            >
              <Shield className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">Admin Account</div>
                <div className="text-sm text-gray-500">admin@company.com</div>
              </div>
            </Button>

            <div className="text-xs text-gray-500 mt-2">
              Password for both accounts: user123 / admin123
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
