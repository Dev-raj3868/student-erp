import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Receipt, Search, Filter, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const Fees = () => {
  const feeProcessing = [
    { id: 1, student: "Alice Johnson", rollNo: "CS2021001", amount: 75000, paymentMethod: "Bank Transfer", date: "2024-01-15", status: "pending" },
    { id: 2, student: "Bob Smith", rollNo: "ME2022015", amount: 37500, paymentMethod: "Online Payment", date: "2024-01-15", status: "verified" },
    { id: 3, student: "Carol Davis", rollNo: "EE2020008", amount: 75000, paymentMethod: "Cash", date: "2024-01-14", status: "processing" },
    { id: 4, student: "David Wilson", rollNo: "CE2023022", amount: 25000, paymentMethod: "Cheque", date: "2024-01-14", status: "rejected" },
  ];

  const receipts = [
    { id: 1, receiptNo: "RCP2024001", student: "Alice Johnson", amount: 75000, date: "2024-01-10", semester: "Spring 2024" },
    { id: 2, receiptNo: "RCP2024002", student: "Bob Smith", amount: 37500, date: "2024-01-09", semester: "Spring 2024" },
    { id: 3, receiptNo: "RCP2024003", student: "Carol Davis", amount: 75000, date: "2024-01-08", semester: "Spring 2024" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "secondary",
      verified: "default",
      processing: "outline",
      rejected: "destructive"
    } as const;
    
    const icons = {
      pending: Clock,
      verified: CheckCircle,
      processing: Clock,
      rejected: AlertCircle
    };
    
    const Icon = icons[status as keyof typeof icons];
    
    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        <Icon className="mr-1 h-3 w-3" />
        {status}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fee Processing</h1>
          <p className="text-muted-foreground mt-2">Process payments and generate receipts</p>
        </div>
        <Button>
          <Receipt className="mr-2 h-4 w-4" />
          Generate Receipt
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Processed Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">Receipts generated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Amount Processed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹11,25,000</div>
            <p className="text-xs text-muted-foreground">Today's total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Processing Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Success rate</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Payment Processing Queue</CardTitle>
              <CardDescription>Payments requiring verification and processing</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search payments..." className="pl-8 w-64" />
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
            {feeProcessing.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium">{payment.student}</h3>
                    <p className="text-sm text-muted-foreground">{payment.rollNo}</p>
                  </div>
                  <div>
                    <p className="font-medium">₹{payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{payment.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="font-medium">{payment.date}</p>
                    <p className="text-sm text-muted-foreground">Payment Date</p>
                  </div>
                  <div>
                    {getStatusBadge(payment.status)}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button size="sm">Process</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Receipts</CardTitle>
          <CardDescription>Recently generated fee receipts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {receipts.map((receipt) => (
              <div key={receipt.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <h3 className="font-medium">{receipt.receiptNo}</h3>
                    <p className="text-sm text-muted-foreground">Receipt Number</p>
                  </div>
                  <div>
                    <p className="font-medium">{receipt.student}</p>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                  </div>
                  <div>
                    <p className="font-medium">₹{receipt.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{receipt.semester}</p>
                  </div>
                  <div>
                    <p className="font-medium">{receipt.date}</p>
                    <p className="text-sm text-muted-foreground">Generated Date</p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">
                    <Receipt className="mr-1 h-3 w-3" />
                    Download
                  </Button>
                  <Button size="sm">Email</Button>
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