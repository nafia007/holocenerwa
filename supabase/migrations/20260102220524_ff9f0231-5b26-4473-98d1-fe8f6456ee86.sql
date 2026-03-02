-- Create table for notification email signups
CREATE TABLE public.notification_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.notification_signups ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public signup)
CREATE POLICY "Anyone can signup for notifications"
ON public.notification_signups
FOR INSERT
WITH CHECK (true);

-- Only admins can view signups
CREATE POLICY "Admins can view all notification signups"
ON public.notification_signups
FOR SELECT
USING (has_role(auth.uid(), 'admin'::user_role));