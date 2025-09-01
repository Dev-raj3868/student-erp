import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Clock, GraduationCap, Download, TrendingUp } from "lucide-react";

const Exams = () => {
  const upcomingExams = [
    {
      id: 1,
      subject: "Computer Networks",
      date: "2024-02-20",
      time: "10:00 AM - 1:00 PM",
      hall: "Hall A",
      seat: "A-25",
      syllabus: "Chapters 1-8",
      status: "scheduled"
    },
    {
      id: 2,
      subject: "Database Management Systems",
      date: "2024-02-22",
      time: "2:00 PM - 5:00 PM",
      hall: "Hall B",
      seat: "B-12",
      syllabus: "Chapters 1-10",
      status: "scheduled"
    },
    {
      id: 3,
      subject: "Software Engineering",
      date: "2024-02-25",
      time: "10:00 AM - 1:00 PM",
      hall: "Hall C",
      seat: "C-08",
      syllabus: "Chapters 1-6",
      status: "scheduled"
    }
  ];

  const examResults = [
    {
      id: 1,
      subject: "Data Structures",
      semester: "Fall 2023",
      marks: 85,
      totalMarks: 100,
      grade: "A",
      publishDate: "2024-01-15",
      status: "published"
    },
    {
      id: 2,
      subject: "Computer Architecture",
      semester: "Fall 2023",
      marks: 78,
      totalMarks: 100,
      grade: "B+",
      publishDate: "2024-01-12",
      status: "published"
    },
    {
      id: 3,
      subject: "Operating Systems",
      semester: "Fall 2023",
      marks: 92,
      totalMarks: 100,
      grade: "A+",
      publishDate: "2024-01-10",
      status: "published"
    }
  ];

  const semesterPerformance = {
    totalSubjects: 6,
    resultsPublished: 3,
    averageMarks: 85,
    cgpa: 8.5,
    semester: "Fall 2023"
  };

  const getGradeBadge = (grade: string) => {
    const colorMap: Record<string, string> = {
      'A+': 'default',
      'A': 'default', 
      'B+': 'secondary',
      'B': 'secondary',
      'C': 'outline'
    };
    
    return <Badge variant={colorMap[grade] as any}>{grade}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      scheduled: "default",
      published: "secondary"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exam Results</h1>
          <p className="text-muted-foreground mt-2">View your examination schedule and results</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Marksheet
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Exams</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingExams.length}</div>
            <p className="text-xs text-muted-foreground">Scheduled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Results Published</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{semesterPerformance.resultsPublished}</div>
            <p className="text-xs text-muted-foreground">Out of {semesterPerformance.totalSubjects}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Marks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{semesterPerformance.averageMarks}%</div>
            <p className="text-xs text-muted-foreground">Current semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">CGPA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{semesterPerformance.cgpa}</div>
            <p className="text-xs text-muted-foreground">Cumulative GPA</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Examinations</CardTitle>
            <CardDescription>Your scheduled exams and details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-lg">{exam.subject}</h3>
                      <p className="text-sm text-muted-foreground">Syllabus: {exam.syllabus}</p>
                    </div>
                    {getStatusBadge(exam.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{exam.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{exam.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span>{exam.hall}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>Seat: {exam.seat}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Results</CardTitle>
            <CardDescription>Your published examination results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {examResults.map((result) => (
                <div key={result.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-lg">{result.subject}</h3>
                      <p className="text-sm text-muted-foreground">{result.semester}</p>
                    </div>
                    <div className="text-right">
                      {getGradeBadge(result.grade)}
                      <p className="text-sm text-muted-foreground mt-1">Published: {result.publishDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-2xl font-bold">{result.marks}</span>
                      <span className="text-muted-foreground">/ {result.totalMarks}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="mr-1 h-3 w-3" />
                      Result
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-blue-900">Academic Performance Summary</h3>
              <p className="text-blue-700">
                You have maintained an excellent CGPA of {semesterPerformance.cgpa} with an average of {semesterPerformance.averageMarks}% 
                in published results. {semesterPerformance.totalSubjects - semesterPerformance.resultsPublished} more results are pending.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Exams;