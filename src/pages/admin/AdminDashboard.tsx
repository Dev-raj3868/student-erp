import { DashboardCard } from "@/components/DashboardCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  DollarSign, 
  Building2, 
  BookOpen, 
  TrendingUp, 
  Calendar,
  AlertCircle,
  CheckCircle
} from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Administrator Dashboard</h1>
        <p className="text-muted-foreground">
          Complete system overview and management controls
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Students"
          value="2,847"
          description="Active enrolled students"
          icon={Users}
          trend={{ value: 8.2, isPositive: true }}
        />
        <DashboardCard
          title="Revenue (Monthly)"
          value="₹12,45,000"
          description="Fee collections this month"
          icon={DollarSign}
          trend={{ value: 12.1, isPositive: true }}
        />
        <DashboardCard
          title="Hostel Occupancy"
          value="87%"
          description="1,240 of 1,425 beds occupied"
          icon={Building2}
          trend={{ value: -2.3, isPositive: false }}
        />
        <DashboardCard
          title="Active Courses"
          value="164"
          description="Courses running this semester"
          icon={BookOpen}
          trend={{ value: 5.7, isPositive: true }}
        />
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common administrative tasks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Process New Admissions (23 pending)
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <DollarSign className="mr-2 h-4 w-4" />
              Generate Fee Reports
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Building2 className="mr-2 h-4 w-4" />
              Manage Hostel Allocations
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <BookOpen className="mr-2 h-4 w-4" />
              Review Exam Schedules
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              System updates and notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-emerald-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Semester fee collection completed</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Hostel Block B maintenance scheduled</p>
                <p className="text-xs text-muted-foreground">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-emerald-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">New admission batch processed</p>
                <p className="text-xs text-muted-foreground">6 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Exam results uploaded for CS Department</p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Overview */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Department Overview</CardTitle>
          <CardDescription>
            Student enrollment by department
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Computer Science</h4>
              <p className="text-2xl font-bold text-primary">756</p>
              <p className="text-sm text-muted-foreground">Students enrolled</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Mechanical Engineering</h4>
              <p className="text-2xl font-bold text-staff">623</p>
              <p className="text-sm text-muted-foreground">Students enrolled</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Business Administration</h4>
              <p className="text-2xl font-bold text-student">589</p>
              <p className="text-sm text-muted-foreground">Students enrolled</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Other Departments</h4>
              <p className="text-2xl font-bold text-accent">879</p>
              <p className="text-sm text-muted-foreground">Students enrolled</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;