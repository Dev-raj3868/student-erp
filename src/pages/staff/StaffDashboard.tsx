import { DashboardCard } from "@/components/DashboardCard";
import { AIAssistant } from "@/components/AIAssistant";
import { AINotifications } from "@/components/AINotifications";
import { VoiceToText } from "@/components/VoiceToText";
import { OCRAutoFill } from "@/components/OCRAutoFill";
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
  const recentActivities = [
    { id: 1, type: 'completed', action: 'Processed fee payment for Student ID: CS2021001', timestamp: '2 hours ago' },
    { id: 2, type: 'pending', action: 'Hostel room allocation pending approval', timestamp: '4 hours ago' },
    { id: 3, type: 'completed', action: 'Updated student contact information', timestamp: '6 hours ago' },
    { id: 4, type: 'alert', action: 'Fee payment overdue reminder sent', timestamp: '8 hours ago' }
  ];

  const pendingTasks = [
    { id: 1, title: 'Process fee receipts', dueDate: 'Today 5:00 PM', priority: 'high' },
    { id: 2, title: 'Update student records', dueDate: 'Tomorrow', priority: 'medium' },
    { id: 3, title: 'Hostel room inspection', dueDate: 'This week', priority: 'low' }
  ];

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

      {/* AI Features Section */}
      <div className="grid gap-6 md:grid-cols-3">
        <AINotifications userRole="staff" />
        
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Voice Data Entry</CardTitle>
            <CardDescription>Speak to enter student data or notes</CardDescription>
          </CardHeader>
          <CardContent>
            <VoiceToText 
              onTranscription={(text) => console.log('Staff voice input:', text)}
              placeholder="Speak to enter student data or notes..."
            />
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Document Scanner</CardTitle>
            <CardDescription>Scan student forms or documents</CardDescription>
          </CardHeader>
          <CardContent>
            <OCRAutoFill 
              onTextExtracted={(text) => console.log('Staff OCR text:', text)}
              placeholder="Scan student forms or documents..."
            />
          </CardContent>
        </Card>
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

      {/* Recent Activities, Pending Tasks & AI Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Your recent actions and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg border">
                <div className="mt-0.5">
                  {activity.type === 'completed' && <CheckCircle className="h-4 w-4 text-green-600" />}
                  {activity.type === 'pending' && <Clock className="h-4 w-4 text-yellow-600" />}
                  {activity.type === 'alert' && <AlertCircle className="h-4 w-4 text-red-600" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Tasks</CardTitle>
            <CardDescription>Tasks that require your attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-medium text-sm">{task.title}</p>
                  <p className="text-xs text-muted-foreground">Due: {task.dueDate}</p>
                </div>
                <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Assistant */}
        <AIAssistant role="staff" />
      </div>
    </div>
  );
};

export default StaffDashboard;