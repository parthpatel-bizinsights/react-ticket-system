import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { indexRoutes } from "./routes/index.routes";
import { store } from "./redux/store";
import { Provider } from "react-redux";

const queryClient = new QueryClient();
const router = createBrowserRouter(indexRoutes);

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          {/* <BrowserRouter>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
          </BrowserRouter> */}
          <RouterProvider router={router} />
        </AuthProvider>
      </TooltipProvider>
    </Provider>
  </QueryClientProvider>
);
