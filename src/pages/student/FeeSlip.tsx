import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, FileText, CheckCircle, Calendar, IndianRupee, Building } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FeeSlipData {
  receipt_number: string;
  payment_id: string;
  student_name: string;
  student_email: string;
  amount_paid: number;
  currency: string;
  payment_date: string;
  payment_method: string;
  fee_items: any[];
  status: string;
  institution_name: string;
  generated_at: string;
}

const FeeSlip = () => {
  const { toast } = useToast();
  const [feeSlip] = useState<FeeSlipData>({
    receipt_number: 'REC-12345678-90AB-CDEF',
    payment_id: 'pay_1234567890abcdef',
    student_name: 'John Doe',
    student_email: 'john.doe@student.edu',
    amount_paid: 161563,
    currency: 'INR',
    payment_date: '2024-03-15T10:30:00Z',
    payment_method: 'Razorpay',
    fee_items: [
      { description: 'Academic Fee', amount: 75000 },
      { description: 'Mess Advance', amount: 40000 },
      { description: 'Hostel Fee - Single Seater', amount: 45000 },
      { description: 'Back Paper Fee', amount: 1563 }
    ],
    status: 'success',
    institution_name: 'EduManage Pro',
    generated_at: '2024-03-15T10:35:00Z'
  });

  const downloadFeeSlip = () => {
    // Create HTML content for the fee slip
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Fee Receipt - ${feeSlip.receipt_number}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .receipt-details { margin-bottom: 20px; }
          .fee-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .fee-table th, .fee-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          .fee-table th { background-color: #f2f2f2; }
          .total-row { font-weight: bold; background-color: #f9f9f9; }
          .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${feeSlip.institution_name}</h1>
          <h2>Fee Payment Receipt</h2>
          <p>Receipt No: ${feeSlip.receipt_number}</p>
        </div>
        
        <div class="receipt-details">
          <p><strong>Student Name:</strong> ${feeSlip.student_name}</p>
          <p><strong>Email:</strong> ${feeSlip.student_email}</p>
          <p><strong>Payment Date:</strong> ${new Date(feeSlip.payment_date).toLocaleDateString()}</p>
          <p><strong>Payment ID:</strong> ${feeSlip.payment_id}</p>
          <p><strong>Payment Method:</strong> ${feeSlip.payment_method}</p>
          <p><strong>Status:</strong> ${feeSlip.status.toUpperCase()}</p>
        </div>
        
        <table class="fee-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount (${feeSlip.currency})</th>
            </tr>
          </thead>
          <tbody>
            ${feeSlip.fee_items.map(item => 
              `<tr>
                <td>${item.description}</td>
                <td>₹${item.amount.toLocaleString()}</td>
              </tr>`
            ).join('')}
            <tr class="total-row">
              <td><strong>Total Amount Paid</strong></td>
              <td><strong>₹${feeSlip.amount_paid.toLocaleString()}</strong></td>
            </tr>
          </tbody>
        </table>
        
        <div class="footer">
          <p>Generated on: ${new Date(feeSlip.generated_at).toLocaleString()}</p>
          <p>This is a computer-generated receipt and does not require a signature.</p>
        </div>
      </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Fee_Receipt_${feeSlip.receipt_number}.html`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Fee Slip Downloaded",
      description: "Your fee receipt has been downloaded successfully."
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl animate-fade-in">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Fee Payment Receipt</h1>
        <p className="text-muted-foreground">Official receipt for your fee payment</p>
      </div>

      <Card className="shadow-card border-2 border-primary/20">
        <CardHeader className="bg-gradient-primary text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building className="h-8 w-8" />
              <div>
                <CardTitle className="text-2xl">{feeSlip.institution_name}</CardTitle>
                <p className="text-white/90">Student Fee Management System</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <CheckCircle className="h-4 w-4 mr-1" />
              Paid
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          {/* Receipt Header */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold mb-2">Official Fee Receipt</h2>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="text-lg font-mono font-bold text-primary">
                Receipt No: {feeSlip.receipt_number}
              </p>
            </div>
          </div>

          {/* Student & Payment Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Student Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Name:</span>
                  <span>{feeSlip.student_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Email:</span>
                  <span>{feeSlip.student_email}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Payment Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Payment ID:</span>
                  <span className="font-mono text-xs">{feeSlip.payment_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{new Date(feeSlip.payment_date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Method:</span>
                  <span>{feeSlip.payment_method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <Badge variant="default" className="bg-green-100 text-green-700">
                    {feeSlip.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Fee Breakdown */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <IndianRupee className="h-5 w-5" />
              Fee Breakdown
            </h3>
            
            <div className="border rounded-lg overflow-hidden">
              <div className="bg-muted/30 p-4 font-semibold border-b grid grid-cols-2">
                <span>Description</span>
                <span className="text-right">Amount ({feeSlip.currency})</span>
              </div>
              
              {feeSlip.fee_items.map((item, index) => (
                <div key={index} className="p-4 border-b grid grid-cols-2">
                  <span>{item.description}</span>
                  <span className="text-right font-medium">₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
              
              <div className="p-4 bg-primary/5 font-bold text-lg grid grid-cols-2">
                <span>Total Amount Paid</span>
                <span className="text-right text-primary">₹{feeSlip.amount_paid.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Footer */}
          <div className="text-center space-y-4">
            <Button onClick={downloadFeeSlip} className="w-full md:w-auto" size="lg">
              <Download className="h-5 w-5 mr-2" />
              Download Receipt
            </Button>
            
            <div className="text-sm text-muted-foreground">
              <p>Generated on: {new Date(feeSlip.generated_at).toLocaleString()}</p>
              <p className="mt-2">This is a computer-generated receipt and does not require a signature.</p>
              <p>For any queries, please contact the accounts department.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FeeSlip;