import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Chatbot from "@/components/Chatbot";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const { userRole } = useAuth();
  const pathRole = location.pathname.split('/')[2];
  const role = (['admin', 'staff', 'student'].includes(pathRole) ? pathRole : userRole?.role) as 'admin' | 'staff' | 'student' | undefined;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar role={role ?? 'student'} />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b bg-card px-4">
            <SidebarTrigger className="mr-4" />
            <div className="flex items-center gap-2">
              <h2 className="font-semibold capitalize">{role ? `${role} Portal` : 'Dashboard'}</h2>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
        <Chatbot />
      </div>
    </SidebarProvider>
  );
}