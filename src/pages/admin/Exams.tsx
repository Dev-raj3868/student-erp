import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, Filter, Calendar, Clock, Users } from "lucide-react";
import { Input } from "@/components/ui/input";

const Exams = () => {
  const exams = [
    { 
      id: 1, 
      subject: "Computer Networks", 
      course: "Computer Science", 
      date: "2024-02-20", 
      time: "10:00 AM", 
      duration: "3 hours", 
      hall: "Hall A", 
      students: 85,
      status: "scheduled" 
    },
    { 
      id: 2, 
      subject: "Thermodynamics", 
      course: "Mechanical Engineering", 
      date: "2024-02-22", 
      time: "2:00 PM", 
      duration: "3 hours", 
      hall: "Hall B", 
      students: 92,
      status: "scheduled" 
    },
    { 
      id: 3, 
      subject: "Circuit Analysis", 
      course: "Electrical Engineering", 
      date: "2024-02-18", 
      time: "10:00 AM", 
      duration: "3 hours", 
      hall: "Hall C", 
      students: 78,
      status: "completed" 
    },
    { 
      id: 4, 
      subject: "Structural Engineering", 
      course: "Civil Engineering", 
      date: "2024-02-25", 
      time: "2:00 PM", 
      duration: "3 hours", 
      hall: "Hall D", 
      students: 68,
      status: "draft" 
    },
  ];

  const results = [
    { id: 1, exam: "Circuit Analysis", course: "Electrical Engineering", uploaded: "2024-02-19", students: 78, processed: 78 },
    { id: 2, exam: "Database Systems", course: "Computer Science", uploaded: "2024-02-15", students: 85, processed: 85 },
    { id: 3, exam: "Fluid Mechanics", course: "Mechanical Engineering", uploaded: "2024-02-12", students: 92, processed: 89 },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      scheduled: "default",
      completed: "secondary",
      draft: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Examination Management</h1>
          <p className="text-muted-foreground mt-2">Schedule exams and manage results</p>
        </div>
        <Button>
          <BookOpen className="mr-2 h-4 w-4" />
          Schedule Exam
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Exams</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed Exams</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Results Published</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">Enrolled for exams</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Exam Schedule</CardTitle>
              <CardDescription>Upcoming and scheduled examinations</CardDescription>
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
            {exams.map((exam) => (
              <div key={exam.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-6 gap-4">
                  <div>
                    <h3 className="font-medium">{exam.subject}</h3>
                    <p className="text-sm text-muted-foreground">{exam.course}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{exam.date}</p>
                      <p className="text-sm text-muted-foreground">Date</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{exam.time}</p>
                      <p className="text-sm text-muted-foreground">{exam.duration}</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">{exam.hall}</p>
                    <p className="text-sm text-muted-foreground">Exam Hall</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{exam.students}</p>
                      <p className="text-sm text-muted-foreground">Students</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(exam.status)}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">View</Button>
                  <Button size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Results</CardTitle>
          <CardDescription>Recently uploaded examination results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.map((result) => (
              <div key={result.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <h3 className="font-medium">{result.exam}</h3>
                    <p className="text-sm text-muted-foreground">{result.course}</p>
                  </div>
                  <div>
                    <p className="font-medium">{result.uploaded}</p>
                    <p className="text-sm text-muted-foreground">Upload Date</p>
                  </div>
                  <div>
                    <p className="font-medium">{result.students} Students</p>
                    <p className="text-sm text-muted-foreground">Total Appeared</p>
                  </div>
                  <div>
                    <p className="font-medium">{result.processed}/{result.students}</p>
                    <p className="text-sm text-muted-foreground">Results Processed</p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">View Results</Button>
                  <Button size="sm">Publish</Button>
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