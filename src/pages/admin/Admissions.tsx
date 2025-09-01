import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

const Admissions = () => {
  const applications = [
    { id: 1, name: "John Doe", email: "john@example.com", course: "Computer Science", status: "pending", date: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", course: "Mechanical Engineering", status: "approved", date: "2024-01-14" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", course: "Electrical Engineering", status: "rejected", date: "2024-01-13" },
    { id: 4, name: "Sarah Wilson", email: "sarah@example.com", course: "Civil Engineering", status: "pending", date: "2024-01-12" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "secondary",
      approved: "default",
      rejected: "destructive"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admission Management</h1>
          <p className="text-muted-foreground mt-2">Manage student applications and admissions</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          New Application
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Application Queue</CardTitle>
              <CardDescription>Review and process student applications</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search applications..." className="pl-8 w-64" />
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
            {applications.map((app) => (
              <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <h3 className="font-medium">{app.name}</h3>
                    <p className="text-sm text-muted-foreground">{app.email}</p>
                  </div>
                  <div>
                    <p className="font-medium">{app.course}</p>
                    <p className="text-sm text-muted-foreground">Course Applied</p>
                  </div>
                  <div>
                    <p className="font-medium">{app.date}</p>
                    <p className="text-sm text-muted-foreground">Application Date</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(app.status)}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">Review</Button>
                  <Button size="sm">Process</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Admissions;