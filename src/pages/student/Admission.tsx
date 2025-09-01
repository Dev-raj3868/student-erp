import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, CheckCircle, Clock, FileText, Download } from "lucide-react";

const Admission = () => {
  const admissionStatus = {
    applicationId: "APP2024CS001",
    status: "approved",
    submissionDate: "2024-01-10",
    lastUpdated: "2024-01-20",
    course: "Computer Science Engineering",
    semester: "Spring 2024",
    startDate: "2024-02-01"
  };

  const documents = [
    { name: "10th Marksheet", status: "verified", uploadDate: "2024-01-10" },
    { name: "12th Marksheet", status: "verified", uploadDate: "2024-01-10" },
    { name: "Transfer Certificate", status: "verified", uploadDate: "2024-01-12" },
    { name: "Medical Certificate", status: "pending", uploadDate: "2024-01-15" },
    { name: "Character Certificate", status: "verified", uploadDate: "2024-01-14" }
  ];

  const timeline = [
    { date: "2024-01-10", event: "Application Submitted", status: "completed" },
    { date: "2024-01-15", event: "Document Verification", status: "completed" },
    { date: "2024-01-18", event: "Eligibility Review", status: "completed" },
    { date: "2024-01-20", event: "Application Approved", status: "completed" },
    { date: "2024-02-01", event: "Course Commencement", status: "upcoming" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      approved: "default",
      pending: "secondary",
      rejected: "destructive",
      verified: "default",
      completed: "default",
      upcoming: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'upcoming':
        return <Clock className="h-4 w-4 text-blue-600" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admission Status</h1>
          <p className="text-muted-foreground mt-2">Track your admission application progress</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Offer Letter
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Application Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Application ID</p>
                  <p className="font-medium">{admissionStatus.applicationId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(admissionStatus.status)}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Course</p>
                  <p className="font-medium">{admissionStatus.course}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Semester</p>
                  <p className="font-medium">{admissionStatus.semester}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Submission Date</p>
                  <p className="font-medium">{admissionStatus.submissionDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Course Start Date</p>
                  <p className="font-medium">{admissionStatus.startDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Document Verification</CardTitle>
              <CardDescription>Status of your submitted documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">Uploaded: {doc.uploadDate}</p>
                      </div>
                    </div>
                    {getStatusBadge(doc.status)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Application Timeline</CardTitle>
              <CardDescription>Track your admission progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    {getStatusIcon(item.status)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{item.event}</p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                      {index < timeline.length - 1 && (
                        <div className="w-px h-6 bg-border ml-2 mt-2" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {admissionStatus.status === 'approved' && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-900">Congratulations!</h3>
                <p className="text-green-700">
                  Your admission has been approved for {admissionStatus.course}. 
                  Please proceed with fee payment and course registration.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Admission;