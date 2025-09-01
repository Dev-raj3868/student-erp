import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Download, Receipt, AlertCircle, CheckCircle } from "lucide-react";

const Fees = () => {
  const feeStructure = {
    totalFees: 150000,
    paidAmount: 75000,
    pendingAmount: 75000,
    semester: "Spring 2024"
  };

  const feeBreakdown = [
    { component: "Tuition Fee", amount: 120000, status: "partial", paid: 60000 },
    { component: "Lab Fee", amount: 15000, status: "paid", paid: 15000 },
    { component: "Library Fee", amount: 5000, status: "pending", paid: 0 },
    { component: "Exam Fee", amount: 8000, status: "pending", paid: 0 },
    { component: "Miscellaneous", amount: 2000, status: "pending", paid: 0 }
  ];

  const paymentHistory = [
    { id: 1, receiptNo: "RCP2024001", amount: 75000, date: "2024-01-15", semester: "Spring 2024", method: "Online Payment", status: "success" },
    { id: 2, receiptNo: "RCP2023089", amount: 150000, date: "2023-08-20", semester: "Fall 2023", method: "Bank Transfer", status: "success" },
    { id: 3, receiptNo: "RCP2023045", amount: 150000, date: "2023-02-15", semester: "Spring 2023", method: "Online Payment", status: "success" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: "default",
      partial: "secondary",
      pending: "destructive",
      success: "default"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'partial':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fee Records</h1>
          <p className="text-muted-foreground mt-2">View your fee payments and download receipts</p>
        </div>
        <Button>
          <CreditCard className="mr-2 h-4 w-4" />
          Pay Fees
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{feeStructure.totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{feeStructure.semester}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{feeStructure.paidAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">50% of total fees</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹{feeStructure.pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Due by Feb 28, 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50%</div>
            <p className="text-xs text-muted-foreground">Fees paid</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Fee Breakdown</CardTitle>
            <CardDescription>Detailed breakdown of semester fees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feeBreakdown.map((fee, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(fee.status)}
                    <div>
                      <p className="font-medium">{fee.component}</p>
                      <p className="text-sm text-muted-foreground">
                        ₹{fee.paid.toLocaleString()} / ₹{fee.amount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{fee.amount.toLocaleString()}</p>
                    {getStatusBadge(fee.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Your fee payment records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentHistory.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Receipt className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{payment.receiptNo}</p>
                      <p className="text-sm text-muted-foreground">{payment.semester}</p>
                      <p className="text-sm text-muted-foreground">{payment.method}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{payment.date}</p>
                    <div className="flex items-center gap-2 justify-end mt-1">
                      {getStatusBadge(payment.status)}
                      <Button variant="outline" size="sm">
                        <Download className="mr-1 h-3 w-3" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {feeStructure.pendingAmount > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-8 w-8 text-orange-600" />
              <div>
                <h3 className="text-lg font-semibold text-orange-900">Payment Reminder</h3>
                <p className="text-orange-700">
                  You have ₹{feeStructure.pendingAmount.toLocaleString()} pending fee payment. 
                  Please pay by February 28, 2024 to avoid late fees.
                </p>
              </div>
              <Button className="ml-auto">
                <CreditCard className="mr-2 h-4 w-4" />
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Fees;