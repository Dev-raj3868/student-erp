import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Receipt, Search, Filter, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const Fees = () => {
  const feeRecords = [
    { id: 1, student: "Alice Johnson", rollNo: "CS2021001", amount: 75000, dueDate: "2024-02-15", status: "paid", semester: "Spring 2024" },
    { id: 2, student: "Bob Smith", rollNo: "ME2022015", amount: 75000, dueDate: "2024-02-15", status: "pending", semester: "Spring 2024" },
    { id: 3, student: "Carol Davis", rollNo: "EE2020008", amount: 75000, dueDate: "2024-02-10", status: "overdue", semester: "Spring 2024" },
    { id: 4, student: "David Wilson", rollNo: "CE2023022", amount: 75000, dueDate: "2024-02-20", status: "partial", semester: "Spring 2024" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: "default",
      pending: "secondary",
      overdue: "destructive",
      partial: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fee Management</h1>
          <p className="text-muted-foreground mt-2">Track and manage student fee payments</p>
        </div>
        <Button>
          <Receipt className="mr-2 h-4 w-4" />
          Generate Receipt
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collection</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹45,67,890</div>
            <p className="text-xs text-muted-foreground">+15% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹12,45,000</div>
            <p className="text-xs text-muted-foreground">From 165 students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹3,25,000</div>
            <p className="text-xs text-muted-foreground">From 43 students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Fee Records</CardTitle>
              <CardDescription>Student fee payment status and history</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by student or roll no..." className="pl-8 w-64" />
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
            {feeRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium">{record.student}</h3>
                    <p className="text-sm text-muted-foreground">{record.rollNo}</p>
                  </div>
                  <div>
                    <p className="font-medium">₹{record.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{record.semester}</p>
                  </div>
                  <div>
                    <p className="font-medium">{record.dueDate}</p>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(record.status)}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button size="sm">Receipt</Button>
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

export default Fees;