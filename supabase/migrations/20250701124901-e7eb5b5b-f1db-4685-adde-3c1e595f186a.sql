
-- Create profiles table for user management
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  username TEXT,
  wallet_address TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  PRIMARY KEY (id)
);

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (new.id, new.raw_user_meta_data ->> 'username');
  RETURN new;
END;
$$;

-- Create trigger for automatic profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Create tokenization_requests table
CREATE TABLE public.tokenization_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  
  -- Personal Information
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  
  -- Tokenization Details
  tokenization_standard TEXT NOT NULL,
  asset_type TEXT NOT NULL,
  asset_name TEXT NOT NULL,
  asset_location TEXT,
  asset_value DECIMAL(20,2),
  asset_description TEXT,
  ownership TEXT,
  tokenization_goals TEXT,
  timeline TEXT,
  
  -- Contract Details
  contract_address TEXT,
  token_symbol TEXT,
  min_investment DECIMAL(20,2),
  funding_duration INTEGER, -- in seconds
  funding_target DECIMAL(20,2),
  
  -- Status and Metadata
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'deployed')),
  rejection_reason TEXT,
  approved_at TIMESTAMP WITH TIME ZONE,
  deployed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create deployed_tokens table to track active tokens
CREATE TABLE public.deployed_tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tokenization_request_id UUID NOT NULL REFERENCES public.tokenization_requests ON DELETE CASCADE,
  contract_address TEXT NOT NULL UNIQUE,
  token_name TEXT NOT NULL,
  token_symbol TEXT NOT NULL,
  total_supply DECIMAL(30,0),
  current_supply DECIMAL(30,0) DEFAULT 0,
  funding_raised DECIMAL(20,2) DEFAULT 0,
  investor_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tokenization_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deployed_tokens ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for tokenization_requests
CREATE POLICY "Users can view own tokenization requests" ON public.tokenization_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create tokenization requests" ON public.tokenization_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending requests" ON public.tokenization_requests
  FOR UPDATE USING (auth.uid() = user_id AND status = 'pending');

-- RLS Policies for deployed_tokens (public read access for marketplace)
CREATE POLICY "Public can view deployed tokens" ON public.deployed_tokens
  FOR SELECT TO public USING (true);

-- Create indexes for better performance
CREATE INDEX idx_tokenization_requests_user_id ON public.tokenization_requests(user_id);
CREATE INDEX idx_tokenization_requests_status ON public.tokenization_requests(status);
CREATE INDEX idx_deployed_tokens_contract_address ON public.deployed_tokens(contract_address);
