import { useEffect, useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Registrations from "@/pages/Registrations";
import Vendors from "@/pages/Vendors";
import Reports from "@/pages/Reports";
import Imports from "@/pages/Imports";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <main className="pt-16 md:pl-64 transition-all duration-300">
        <div className="p-5 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

function Router() {
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (location === '/' && token) {
      setLocation('/dashboard');
    } else if (location !== '/' && !token) {
      setLocation('/');
    }
  }, [location, setLocation]);

  const token = localStorage.getItem('token');

  if (!token && location !== '/') {
    return <Login />;
  }

  if (token && location === '/') {
    return null;
  }

  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard">
        <AuthenticatedLayout>
          <Dashboard />
        </AuthenticatedLayout>
      </Route>
      <Route path="/registrations">
        <AuthenticatedLayout>
          <Registrations />
        </AuthenticatedLayout>
      </Route>
      <Route path="/vendors">
        <AuthenticatedLayout>
          <Vendors />
        </AuthenticatedLayout>
      </Route>
      <Route path="/reports">
        <AuthenticatedLayout>
          <Reports />
        </AuthenticatedLayout>
      </Route>
      <Route path="/imports">
        <AuthenticatedLayout>
          <Imports />
        </AuthenticatedLayout>
      </Route>
      <Route path="/settings">
        <AuthenticatedLayout>
          <Settings />
        </AuthenticatedLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
