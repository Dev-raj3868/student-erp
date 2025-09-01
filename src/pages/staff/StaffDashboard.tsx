import { DashboardCard } from "@/components/DashboardCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Receipt, 
  Building2, 
  BookOpen, 
  Clock, 
  CheckCircle,
  AlertCircle,
  FileText
} from "lucide-react";

const StaffDashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Staff Dashboard</h1>
        <p className="text-muted-foreground">
          Data entry, processing, and student management tools
        </p>
      </div>

      {/* Today's Tasks */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Pending Tasks"
          value="12"
          description="Tasks assigned to you"
          icon={Clock}
        />
        <DashboardCard
          title="Fee Receipts"
          value="45"
          description="Processed today"
          icon={Receipt}
        />
        <DashboardCard
          title="Room Allocations"
          value="8"
          description="Completed this week"
          icon={Building2}
        />
        <DashboardCard
          title="Record Updates"
          value="23"
          description="Student records updated"
          icon={Users}
        />
      </div>

      {/* Task Management */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Today's Tasks
            </CardTitle>
            <CardDescription>
              Your assigned tasks and deadlines
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Receipt className="h-4 w-4 text-staff" />
                <div>
                  <p className="text-sm font-medium">Process fee receipts</p>
                  <p className="text-xs text-muted-foreground">Due: 5:00 PM today</p>
                </div>
              </div>
              <Badge variant="secondary">High</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Update student records</p>
                  <p className="text-xs text-muted-foreground">Due: Tomorrow</p>
                </div>
              </div>
              <Badge variant="outline">Medium</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-secondary" />
                <div>
                  <p className="text-sm font-medium">Hostel room inspection</p>
                  <p className="text-xs text-muted-foreground">Due: This week</p>
                </div>
              </div>
              <Badge variant="outline">Low</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common staff operations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="default" className="w-full justify-start bg-staff hover:bg-staff/90">
              <Receipt className="mr-2 h-4 w-4" />
              Process Fee Payment
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Update Student Info
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Building2 className="mr-2 h-4 w-4" />
              Allocate Hostel Room
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <BookOpen className="mr-2 h-4 w-4" />
              Upload Exam Results
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Statistics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">This Week's Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Fee Receipts</span>
                <span className="text-sm font-medium">156/200</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-staff h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Recent Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-3 w-3 text-emerald-600" />
              <span className="text-sm">CS Dept results uploaded</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-3 w-3 text-amber-600" />
              <span className="text-sm">Fee reminder sent to 45 students</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-3 w-3 text-emerald-600" />
              <span className="text-sm">Room 204-B allocated</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Department Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Active Cases</span>
                <span className="text-sm font-medium">34</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Completed</span>
                <span className="text-sm font-medium">127</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Success Rate</span>
                <span className="text-sm font-medium text-staff">94%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StaffDashboard;