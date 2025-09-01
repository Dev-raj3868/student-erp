import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Filter, Download } from "lucide-react";
import { Input } from "@/components/ui/input";

const Students = () => {
  const students = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", course: "Computer Science", year: "3rd Year", status: "active", rollNo: "CS2021001" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", course: "Mechanical Engineering", year: "2nd Year", status: "active", rollNo: "ME2022015" },
    { id: 3, name: "Carol Davis", email: "carol@example.com", course: "Electrical Engineering", year: "4th Year", status: "graduated", rollNo: "EE2020008" },
    { id: 4, name: "David Wilson", email: "david@example.com", course: "Civil Engineering", year: "1st Year", status: "active", rollNo: "CE2023022" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      graduated: "secondary",
      suspended: "destructive"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Records</h1>
          <p className="text-muted-foreground mt-2">Manage all student information and records</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Users className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,643</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Graduated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">184</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Suspended</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Student Directory</CardTitle>
              <CardDescription>Complete list of all students</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search students..." className="pl-8 w-64" />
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
            {students.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium">{student.name}</h3>
                    <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                  </div>
                  <div>
                    <p className="font-medium">{student.email}</p>
                    <p className="text-sm text-muted-foreground">Email</p>
                  </div>
                  <div>
                    <p className="font-medium">{student.course}</p>
                    <p className="text-sm text-muted-foreground">Course</p>
                  </div>
                  <div>
                    <p className="font-medium">{student.year}</p>
                    <p className="text-sm text-muted-foreground">Current Year</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(student.status)}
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
    </div>
  );
};

export default Students;