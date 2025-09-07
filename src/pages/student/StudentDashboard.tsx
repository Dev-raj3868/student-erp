import { DashboardCard } from "@/components/DashboardCard";
import { AIAssistant } from "@/components/AIAssistant";
import { AINotifications } from "@/components/AINotifications";
import { VoiceToText } from "@/components/VoiceToText";
import { OCRAutoFill } from "@/components/OCRAutoFill";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  CreditCard, 
  Building2, 
  BookOpen, 
  FileText, 
  Download,
  CheckCircle,
  AlertCircle,
  Calendar,
  Home
} from "lucide-react";

const StudentDashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, John Doe • Student ID: CS2021001
        </p>
      </div>

      {/* Quick Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Current Semester"
          value="6th"
          description="Computer Science Engineering"
          icon={GraduationCap}
        />
        <DashboardCard
          title="Fee Status"
          value="Paid"
          description="₹45,000 paid for current semester"
          icon={CreditCard}
        />
        <DashboardCard
          title="CGPA"
          value="8.7"
          description="Overall performance"
          icon={FileText}
        />
        <DashboardCard
          title="Library Books"
          value="3"
          description="Currently borrowed"
          icon={BookOpen}
        />
      </div>

      {/* AI Features Section */}
      <div className="grid gap-6 md:grid-cols-3 mb-6">
        <AINotifications userRole="student" />
        
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Voice Notes</CardTitle>
            <CardDescription>Speak to take notes or search</CardDescription>
          </CardHeader>
          <CardContent>
            <VoiceToText 
              onTranscription={(text) => console.log('Student voice input:', text)}
              placeholder="Speak to take notes or search..."
            />
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Document Scanner</CardTitle>
            <CardDescription>Scan textbooks, notes, or assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <OCRAutoFill 
              onTextExtracted={(text) => console.log('Student OCR text:', text)}
              placeholder="Scan textbooks, notes, or assignments..."
            />
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & AI Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used features</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <CreditCard className="h-6 w-6" />
                <span className="text-sm">Pay Fees</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <BookOpen className="h-6 w-6" />
                <span className="text-sm">View Results</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <Home className="h-6 w-6" />
                <span className="text-sm">Hostel Info</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <Calendar className="h-6 w-6" />
                <span className="text-sm">Library</span>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* AI Assistant */}
        <div>
          <AIAssistant role="student" />
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              Admission Status
            </CardTitle>
            <CardDescription>
              Your enrollment and admission details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Admission Status</span>
              <Badge className="bg-emerald-600">Confirmed</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Registration</span>
              <Badge variant="secondary">Completed</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Document Verification</span>
              <Badge className="bg-emerald-600">Verified</Badge>
            </div>
            <Button variant="outline" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Download Admission Letter
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-student" />
              Hostel Information
            </CardTitle>
            <CardDescription>
              Your accommodation details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Block</span>
              <span className="font-medium">A-Block</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Room Number</span>
              <span className="font-medium">204-B</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Roommate</span>
              <span className="font-medium">Alex Johnson</span>
            </div>
            <Button variant="outline" className="w-full">
              <FileText className="mr-2 h-4 w-4" />
              View Hostel Rules
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Fee Records & Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Fee Records
            </CardTitle>
            <CardDescription>
              Payment history and receipts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="text-sm font-medium">Semester 6 Fee</p>
                <p className="text-xs text-muted-foreground">Paid on March 15, 2024</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">₹45,000</p>
                <Badge className="bg-emerald-600 text-xs">Paid</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="text-sm font-medium">Hostel Fee</p>
                <p className="text-xs text-muted-foreground">Paid on March 10, 2024</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">₹12,000</p>
                <Badge className="bg-emerald-600 text-xs">Paid</Badge>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Download All Receipts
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
              Updates and notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-emerald-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Exam results published</p>
                <p className="text-xs text-muted-foreground">Data Structures - A grade</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Library book due</p>
                <p className="text-xs text-muted-foreground">"Algorithm Design" due in 3 days</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Fee payment confirmed</p>
                <p className="text-xs text-muted-foreground">Semester fee processed successfully</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Academic Progress */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Academic Progress</CardTitle>
          <CardDescription>
            Your semester-wise performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold text-student">Current Semester (6th)</h4>
              <p className="text-2xl font-bold">8.9</p>
              <p className="text-sm text-muted-foreground">SGPA</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Overall CGPA</h4>
              <p className="text-2xl font-bold text-primary">8.7</p>
              <p className="text-sm text-muted-foreground">Cumulative</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Credits Completed</h4>
              <p className="text-2xl font-bold text-staff">142/160</p>
              <p className="text-sm text-muted-foreground">Total credits</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentDashboard;