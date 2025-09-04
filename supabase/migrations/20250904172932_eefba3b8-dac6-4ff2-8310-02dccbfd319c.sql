-- Create fee_payments table for tracking student fee payments
CREATE TABLE public.fee_payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  payment_id TEXT NOT NULL UNIQUE, -- Razorpay payment ID
  order_id TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed', 'cancelled')),
  payment_method TEXT,
  fee_items JSONB NOT NULL, -- Array of fee items paid
  receipt_url TEXT,
  razorpay_signature TEXT,
  payment_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create fee_structure table for managing fee types
CREATE TABLE public.fee_structure (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  fee_type TEXT NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  academic_year TEXT NOT NULL,
  semester TEXT,
  due_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create student_fees table for tracking individual student fee obligations
CREATE TABLE public.student_fees (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  fee_structure_id UUID NOT NULL REFERENCES public.fee_structure(id) ON DELETE CASCADE,
  amount_due DECIMAL(10,2) NOT NULL,
  amount_paid DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'partial', 'paid', 'overdue')),
  due_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, fee_structure_id)
);

-- Enable RLS on all tables
ALTER TABLE public.fee_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_structure ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_fees ENABLE ROW LEVEL SECURITY;

-- RLS Policies for fee_payments
CREATE POLICY "Users can view their own fee payments"
ON public.fee_payments
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own fee payments"
ON public.fee_payments
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins and staff can view all fee payments"
ON public.fee_payments
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'staff')
  )
);

CREATE POLICY "Admins and staff can manage fee payments"
ON public.fee_payments
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'staff')
  )
);

-- RLS Policies for fee_structure
CREATE POLICY "Everyone can view active fee structures"
ON public.fee_structure
FOR SELECT
USING (is_active = true);

CREATE POLICY "Admins can manage fee structures"
ON public.fee_structure
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
  )
);

-- RLS Policies for student_fees
CREATE POLICY "Users can view their own student fees"
ON public.student_fees
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins and staff can view all student fees"
ON public.student_fees
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'staff')
  )
);

CREATE POLICY "Admins and staff can manage student fees"
ON public.student_fees
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'staff')
  )
);

-- Add triggers for updating updated_at timestamps
CREATE TRIGGER update_fee_payments_updated_at
BEFORE UPDATE ON public.fee_payments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_fee_structure_updated_at
BEFORE UPDATE ON public.fee_structure
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_student_fees_updated_at
BEFORE UPDATE ON public.student_fees
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample fee structure data
INSERT INTO public.fee_structure (fee_type, description, amount, academic_year, due_date) VALUES
('ACADEMIC_FEE', 'Academic Fee', 75000.00, '2024-25', '2024-03-15'),
('MESS_ADVANCE', 'Mess Advance', 40000.00, '2024-25', '2024-03-20'),
('HOSTEL_SINGLE', 'Hostel Fee - Single Seater', 45000.00, '2024-25', '2024-03-25'),
('HEALTH_INSURANCE', 'Health Insurance', 1063.00, '2024-25', '2024-02-15'),
('BACK_PAPER_TERM', 'Special Back Paper (Terminating) Per Subject', 1500.00, '2024-25', '2024-03-30'),
('BACK_PAPER_NOT_PROMOTED', 'Special Back Paper (Not Promoted) Per Subject', 2000.00, '2024-25', '2024-03-30');

-- Function to generate fee slip after successful payment
CREATE OR REPLACE FUNCTION public.generate_fee_slip(payment_id UUID)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  payment_record fee_payments%ROWTYPE;
  student_profile profiles%ROWTYPE;
  fee_slip JSON;
BEGIN
  -- Get payment details
  SELECT * INTO payment_record FROM fee_payments WHERE id = payment_id;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Payment record not found';
  END IF;
  
  -- Get student profile
  SELECT * INTO student_profile FROM profiles WHERE user_id = payment_record.user_id;
  
  -- Generate fee slip JSON
  fee_slip := json_build_object(
    'receipt_number', 'REC-' || payment_record.id,
    'payment_id', payment_record.payment_id,
    'student_name', student_profile.first_name || ' ' || student_profile.last_name,
    'student_email', student_profile.email,
    'amount_paid', payment_record.amount,
    'currency', payment_record.currency,
    'payment_date', payment_record.payment_date,
    'payment_method', payment_record.payment_method,
    'fee_items', payment_record.fee_items,
    'status', payment_record.status,
    'institution_name', 'EduManage Pro',
    'generated_at', NOW()
  );
  
  RETURN fee_slip;
END;
$$;