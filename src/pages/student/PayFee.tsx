import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Download, CheckCircle, AlertCircle, Clock, IndianRupee } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FeeItem {
  id: string;
  description: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: string;
}

interface PaymentGateway {
  id: string;
  name: string;
  icon: string;
}

const PayFee = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedFees, setSelectedFees] = useState<string[]>([]);
  const [studentDetails] = useState({
    id: 'STU001',
    name: 'John Doe',
    course: 'Computer Science',
    year: '3rd Year',
    email: 'john.doe@student.edu',
    mobile: '+91 9876543210'
  });

  const [feeStructure] = useState<FeeItem[]>([
    { id: '1', description: 'ACADEMIC FEE', amount: 75000, status: 'pending', dueDate: '2024-03-15' },
    { id: '2', description: 'MESS ADVANCE', amount: 40000, status: 'pending', dueDate: '2024-03-20' },
    { id: '3', description: 'HOSTEL FEE - SINGLE SEATER', amount: 45000, status: 'pending', dueDate: '2024-03-25' },
    { id: '4', description: 'HEALTH INSURANCE', amount: 1063, status: 'paid', dueDate: '2024-02-15' },
    { id: '5', description: 'SPECIAL BACK PAPER(TERMINATING) PER SUBJECT', amount: 1500, status: 'pending', dueDate: '2024-03-30' },
    { id: '6', description: 'SPECIAL BACK PAPER(NOT PROMOTED) PER SUBJECT', amount: 2000, status: 'pending', dueDate: '2024-03-30' }
  ]);

  const [paymentGateways] = useState<PaymentGateway[]>([
    { id: 'razorpay', name: 'Razorpay', icon: '💳' },
    { id: 'payu', name: 'PayUMoney', icon: '💰' }
  ]);

  const [selectedGateway, setSelectedGateway] = useState('razorpay');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'overdue': return <AlertCircle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="default" className="bg-green-100 text-green-700 border-green-200">Paid</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  const toggleFeeSelection = (feeId: string) => {
    setSelectedFees(prev => 
      prev.includes(feeId) 
        ? prev.filter(id => id !== feeId)
        : [...prev, feeId]
    );
  };

  const calculateTotal = () => {
    return selectedFees.reduce((total, feeId) => {
      const fee = feeStructure.find(f => f.id === feeId);
      return total + (fee ? fee.amount : 0);
    }, 0);
  };

  const handlePayment = async () => {
    if (selectedFees.length === 0) {
      toast({
        title: "No fees selected",
        description: "Please select at least one fee to pay.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    try {
      // Initialize Razorpay payment
      const options = {
        key: 'rzp_test_1234567890', // Replace with your Razorpay key
        amount: calculateTotal() * 100, // Amount in paise
        currency: 'INR',
        name: 'EduManage Pro',
        description: 'Fee Payment',
        order_id: `order_${Date.now()}`, // Generate order from backend
        handler: function (response: any) {
          toast({
            title: "Payment Successful!",
            description: `Payment ID: ${response.razorpay_payment_id}`,
          });
          
          // Here you would typically:
          // 1. Verify payment on backend
          // 2. Update fee status
          // 3. Generate receipt
          
          setSelectedFees([]);
        },
        prefill: {
          name: studentDetails.name,
          email: studentDetails.email,
          contact: studentDetails.mobile
        },
        theme: {
          color: '#3B82F6'
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const pendingFees = feeStructure.filter(fee => fee.status === 'pending');
  const totalPending = pendingFees.reduce((sum, fee) => sum + fee.amount, 0);

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-6 rounded-lg shadow-soft">
        <h1 className="text-2xl font-bold text-center">Online Fee Payment System</h1>
      </div>

      {/* Student Details */}
      <Card className="shadow-card">
        <CardHeader className="bg-muted/50">
          <CardTitle className="text-lg">Student Details in Fee ERP Software</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Student ID</Label>
              <Input value={studentDetails.id} readOnly className="mt-1" />
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Student Name</Label>
              <Input value={studentDetails.name} readOnly className="mt-1" />
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Course Name</Label>
              <Input value={studentDetails.course} readOnly className="mt-1" />
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Current Year</Label>
              <Input value={studentDetails.year} readOnly className="mt-1" />
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Student Email</Label>
              <Input value={studentDetails.email} readOnly className="mt-1" />
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Student Mobile</Label>
              <Input value={studentDetails.mobile} readOnly className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Structure */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IndianRupee className="h-5 w-5" />
            Fee Structure
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader className="bg-primary text-primary-foreground">
                <TableRow>
                  <TableHead className="text-white">Sr.#</TableHead>
                  <TableHead className="text-white">Apply_fees_Head</TableHead>
                  <TableHead className="text-white text-right">Receivable Amount</TableHead>
                  <TableHead className="text-white text-center">Deposit</TableHead>
                  <TableHead className="text-white text-right">Due</TableHead>
                  <TableHead className="text-white text-center">Status</TableHead>
                  <TableHead className="text-white text-center">Select</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeStructure.map((fee, index) => {
                  const deposit = fee.status === 'paid' ? fee.amount : 0;
                  const due = fee.status === 'paid' ? 0 : fee.amount;
                  
                  return (
                    <TableRow key={fee.id} className="hover:bg-muted/50">
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{fee.description}</TableCell>
                      <TableCell className="text-right">₹{fee.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-green-600">₹{deposit.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-red-600">₹{due.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          {getStatusIcon(fee.status)}
                          {getStatusBadge(fee.status)}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {fee.status === 'pending' && (
                          <input
                            type="checkbox"
                            checked={selectedFees.includes(fee.id)}
                            onChange={() => toggleFeeSelection(fee.id)}
                            className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2"
                          />
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
                <TableRow className="bg-muted/50 font-semibold">
                  <TableCell colSpan={2} className="text-right">Total:</TableCell>
                  <TableCell className="text-right">₹{feeStructure.reduce((sum, fee) => sum + fee.amount, 0).toLocaleString()}</TableCell>
                  <TableCell className="text-right text-green-600">₹{feeStructure.filter(f => f.status === 'paid').reduce((sum, fee) => sum + fee.amount, 0).toLocaleString()}</TableCell>
                  <TableCell className="text-right text-red-600">₹{totalPending.toLocaleString()}</TableCell>
                  <TableCell colSpan={2}></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateway Selection */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Choose Gateway Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paymentGateways.map((gateway) => (
              <div
                key={gateway.id}
                className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedGateway === gateway.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-muted hover:border-primary/50'
                }`}
                onClick={() => setSelectedGateway(gateway.id)}
              >
                <input
                  type="radio"
                  name="gateway"
                  checked={selectedGateway === gateway.id}
                  onChange={() => setSelectedGateway(gateway.id)}
                  className="w-4 h-4 text-primary"
                />
                <span className="text-2xl">{gateway.icon}</span>
                <span className="font-medium">{gateway.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Summary */}
      {selectedFees.length > 0 && (
        <Card className="shadow-card border-primary">
          <CardHeader>
            <CardTitle className="text-primary">Payment Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span>Selected Amount:</span>
                <span className="font-bold text-primary">₹{calculateTotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Portal Charges (Inc. Tax):</span>
                <span>₹0.00</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Final Payable Amount:</span>
                <span className="text-primary">₹{calculateTotal().toLocaleString()}</span>
              </div>
              <Button 
                onClick={handlePayment} 
                disabled={loading}
                className="w-full"
                size="lg"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                {loading ? 'Processing...' : 'CONTINUE TO PAY'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PayFee;