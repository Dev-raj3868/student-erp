import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Filter, Edit, FileCheck } from "lucide-react";
import { Input } from "@/components/ui/input";

const Students = () => {
  const students = [
    { id: 1, name: "Alice Johnson", rollNo: "CS2021001", course: "Computer Science", year: "3rd Year", lastUpdated: "2024-01-15", pendingUpdates: 2 },
    { id: 2, name: "Bob Smith", rollNo: "ME2022015", course: "Mechanical Engineering", year: "2nd Year", lastUpdated: "2024-01-12", pendingUpdates: 0 },
    { id: 3, name: "Carol Davis", rollNo: "EE2020008", course: "Electrical Engineering", year: "4th Year", lastUpdated: "2024-01-10", pendingUpdates: 1 },
    { id: 4, name: "David Wilson", rollNo: "CE2023022", course: "Civil Engineering", year: "1st Year", lastUpdated: "2024-01-08", pendingUpdates: 3 },
  ];

  const recentUpdates = [
    { id: 1, student: "Alice Johnson", field: "Contact Information", timestamp: "2024-01-15 10:30 AM", status: "completed" },
    { id: 2, student: "Bob Smith", field: "Academic Records", timestamp: "2024-01-15 09:15 AM", status: "completed" },
    { id: 3, student: "Carol Davis", field: "Fee Status", timestamp: "2024-01-14 03:45 PM", status: "completed" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Updates</h1>
          <p className="text-muted-foreground mt-2">Update and maintain student records</p>
        </div>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Bulk Update
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Students Assigned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">Under your management</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Updates Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Records updated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Student Records</CardTitle>
              <CardDescription>Students assigned for record management</CardDescription>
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
                    <p className="font-medium">{student.course}</p>
                    <p className="text-sm text-muted-foreground">{student.year}</p>
                  </div>
                  <div>
                    <p className="font-medium">{student.lastUpdated}</p>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                  </div>
                  <div>
                    {student.pendingUpdates > 0 ? (
                      <Badge variant="destructive">{student.pendingUpdates} Pending</Badge>
                    ) : (
                      <Badge variant="default">Up to Date</Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Users className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    <Button size="sm">
                      <Edit className="mr-1 h-3 w-3" />
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Updates</CardTitle>
          <CardDescription>Latest record modifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentUpdates.map((update) => (
              <div key={update.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-4">
                  <FileCheck className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="font-medium">{update.student}</p>
                    <p className="text-sm text-muted-foreground">{update.field}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{update.timestamp}</p>
                  <Badge variant="secondary">{update.status}</Badge>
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