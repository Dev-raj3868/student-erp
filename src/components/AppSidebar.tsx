import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BarChart3,
  Users,
  UserPlus,
  Receipt,
  Building2,
  FileText,
  BookOpen,
  GraduationCap,
  CreditCard,
  Home,
  Settings,
  LogOut,
} from "lucide-react";

interface MenuItem {
  title: string;
  url: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

const menuItems: Record<string, MenuGroup[]> = {
  admin: [
    {
      label: "Dashboard",
      items: [
        { title: "Overview", url: "/dashboard/admin", icon: BarChart3 },
        { title: "Analytics", url: "/dashboard/admin/analytics", icon: FileText },
      ],
    },
    {
      label: "Management",
      items: [
        { title: "Admissions", url: "/dashboard/admin/admissions", icon: UserPlus },
        { title: "Student Records", url: "/dashboard/admin/students", icon: Users },
        { title: "Fee Management", url: "/dashboard/admin/fees", icon: Receipt },
        { title: "Hostel Management", url: "/dashboard/admin/hostel", icon: Building2 },
        { title: "Examinations", url: "/dashboard/admin/exams", icon: BookOpen },
      ],
    },
  ],
  staff: [
    {
      label: "Operations",
      items: [
        { title: "Dashboard", url: "/dashboard/staff", icon: Home },
        { title: "Student Updates", url: "/dashboard/staff/students", icon: Users },
        { title: "Fee Processing", url: "/dashboard/staff/fees", icon: Receipt },
        { title: "Hostel Allocation", url: "/dashboard/staff/hostel", icon: Building2 },
        { title: "Exam Results", url: "/dashboard/staff/exams", icon: BookOpen },
      ],
    },
  ],
  student: [
    {
      label: "My Account",
      items: [
        { title: "Dashboard", url: "/dashboard/student", icon: Home },
        { title: "Admission Status", url: "/dashboard/student/admission", icon: GraduationCap },
        { title: "Fee Records", url: "/dashboard/student/fees", icon: CreditCard },
        { title: "Pay Fees", url: "/dashboard/student/pay-fee", icon: Receipt },
        { title: "Hostel Info", url: "/dashboard/student/hostel", icon: Building2 },
        { title: "Library Records", url: "/dashboard/student/library", icon: BookOpen },
        { title: "Exam Results", url: "/dashboard/student/exams", icon: FileText },
      ],
    },
  ],
};

interface AppSidebarProps {
  role: string;
}

export function AppSidebar({ role }: AppSidebarProps) {
  const { open } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const currentPath = location.pathname;

  const groups = menuItems[role] || [];

  const handleLogout = async () => {
    await signOut();
    navigate('/auth');
  };

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted/50";

  return (
    <Sidebar className={!open ? "w-14" : "w-64"} collapsible="icon">
      <div className="p-4">
        <SidebarTrigger className="mb-4" />
        <div className={`flex items-center gap-2 ${!open ? "justify-center" : ""}`}>
          <BookOpen className="h-6 w-6 text-primary" />
          {open && <span className="font-bold text-lg text-primary">EduManage</span>}
        </div>
      </div>

      <SidebarContent>
        {groups.map((group, groupIndex) => (
          <SidebarGroup key={groupIndex}>
            {open && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink to={item.url} className={getNavCls}>
                        <item.icon className="h-4 w-4" />
                        {open && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        <SidebarGroup>
          {open && <SidebarGroupLabel>Account</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/dashboard/settings" className={getNavCls}>
                    <Settings className="h-4 w-4" />
                    {open && <span>Settings</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-2 py-1.5 text-sm hover:bg-destructive/10 text-destructive rounded"
                  >
                    <LogOut className="h-4 w-4" />
                    {open && <span>Logout</span>}
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}