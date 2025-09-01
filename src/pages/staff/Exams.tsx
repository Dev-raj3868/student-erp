import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, Filter, Upload, FileCheck, GraduationCap } from "lucide-react";
import { Input } from "@/components/ui/input";

const Exams = () => {
  const resultUploads = [
    { id: 1, exam: "Computer Networks", course: "Computer Science", examDate: "2024-02-20", students: 85, status: "pending", deadline: "2024-02-25" },
    { id: 2, exam: "Circuit Analysis", course: "Electrical Engineering", examDate: "2024-02-18", students: 78, status: "uploaded", deadline: "2024-02-23" },
    { id: 3, exam: "Thermodynamics", course: "Mechanical Engineering", examDate: "2024-02-15", students: 92, status: "processing", deadline: "2024-02-20" },
    { id: 4, exam: "Structural Engineering", course: "Civil Engineering", examDate: "2024-02-12", students: 68, status: "completed", deadline: "2024-02-17" },
  ];

  const recentUploads = [
    { id: 1, exam: "Database Systems", uploader: "Staff Member", uploadTime: "2024-01-15 02:30 PM", students: 85, status: "processed" },
    { id: 2, exam: "Fluid Mechanics", uploader: "Staff Member", uploadTime: "2024-01-15 11:45 AM", students: 92, status: "processed" },
    { id: 3, exam: "Digital Electronics", uploader: "Staff Member", uploadTime: "2024-01-14 04:20 PM", students: 76, status: "processed" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "destructive",
      uploaded: "secondary",
      processing: "outline",
      completed: "default",
      processed: "default"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exam Results</h1>
          <p className="text-muted-foreground mt-2">Upload and manage examination results</p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Results
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Results awaiting upload</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Uploaded Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">New result uploads</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Students Processed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">253</div>
            <p className="text-xs text-muted-foreground">Results processed today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Upload Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96%</div>
            <p className="text-xs text-muted-foreground">On-time uploads</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Result Upload Queue</CardTitle>
              <CardDescription>Examination results requiring upload</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search exams..." className="pl-8 w-64" />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {resultUploads.map((result) => (
              <div key={result.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium">{result.exam}</h3>
                    <p className="text-sm text-muted-foreground">{result.course}</p>
                  </div>
                  <div>
                    <p className="font-medium">{result.examDate}</p>
                    <p className="text-sm text-muted-foreground">Exam Date</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{result.students}</p>
                      <p className="text-sm text-muted-foreground">Students</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">{result.deadline}</p>
                    <p className="text-sm text-muted-foreground">Deadline</p>
                  </div>
                  <div>
                    {getStatusBadge(result.status)}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">View</Button>
                  <Button size="sm">
                    <Upload className="mr-1 h-3 w-3" />
                    Upload
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Uploads</CardTitle>
          <CardDescription>Recently uploaded examination results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentUploads.map((upload) => (
              <div key={upload.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div className="flex items-center gap-3">
                    <FileCheck className="h-5 w-5 text-green-600" />
                    <div>
                      <h3 className="font-medium">{upload.exam}</h3>
                      <p className="text-sm text-muted-foreground">Exam Name</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">{upload.uploader}</p>
                    <p className="text-sm text-muted-foreground">Uploaded by</p>
                  </div>
                  <div>
                    <p className="font-medium">{upload.uploadTime}</p>
                    <p className="text-sm text-muted-foreground">Upload Time</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{upload.students} Students</p>
                      <p className="text-sm text-muted-foreground">Results uploaded</p>
                    </div>
                    {getStatusBadge(upload.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Exams;