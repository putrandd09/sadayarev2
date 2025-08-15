-- Create analytics tables for tracking visitors and clicks
CREATE TABLE public.page_visits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_path TEXT NOT NULL,
  visitor_ip TEXT,
  user_agent TEXT,
  referrer TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for tracking WhatsApp clicks
CREATE TABLE public.whatsapp_clicks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  service_title TEXT,
  page_source TEXT NOT NULL, -- services, contact, etc
  visitor_ip TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.page_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_clicks ENABLE ROW LEVEL SECURITY;

-- Create policies for analytics (admin can view all, public can insert)
CREATE POLICY "Anyone can insert page visits" 
ON public.page_visits 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Authenticated users can view page visits" 
ON public.page_visits 
FOR SELECT 
USING (auth.role() = 'authenticated');

CREATE POLICY "Anyone can insert whatsapp clicks" 
ON public.whatsapp_clicks 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Authenticated users can view whatsapp clicks" 
ON public.whatsapp_clicks 
FOR SELECT 
USING (auth.role() = 'authenticated');

-- Create indexes for better performance
CREATE INDEX idx_page_visits_created_at ON public.page_visits(created_at);
CREATE INDEX idx_page_visits_page_path ON public.page_visits(page_path);
CREATE INDEX idx_whatsapp_clicks_created_at ON public.whatsapp_clicks(created_at);

-- Insert some sample data for testing
INSERT INTO public.page_visits (page_path, visitor_ip, created_at) VALUES
('/services', '192.168.1.1', now() - interval '5 days'),
('/portfolio', '192.168.1.2', now() - interval '4 days'),
('/services', '192.168.1.3', now() - interval '3 days'),
('/', '192.168.1.4', now() - interval '2 days'),
('/services', '192.168.1.5', now() - interval '1 day'),
('/portfolio', '192.168.1.6', now()),
('/', '192.168.1.7', now()),
('/services', '192.168.1.8', now());

INSERT INTO public.whatsapp_clicks (service_title, page_source, visitor_ip, created_at) VALUES
('Pengembangan Web', 'services', '192.168.1.1', now() - interval '3 days'),
('AI & Machine Learning', 'services', '192.168.1.2', now() - interval '2 days'),
('Pengembangan Mobile', 'services', '192.168.1.3', now() - interval '1 day'),
(NULL, 'contact', '192.168.1.4', now());