-- Create a secure function that only returns WhatsApp number for public use
CREATE OR REPLACE FUNCTION public.get_whatsapp_number()
RETURNS TEXT
LANGUAGE SQL
SECURITY DEFINER
STABLE
AS $$
  SELECT whatsapp_number FROM public.contact_settings LIMIT 1;
$$;

-- Create a secure function that returns safe contact info for public display
CREATE OR REPLACE FUNCTION public.get_public_contact_info()
RETURNS JSON
LANGUAGE SQL
SECURITY DEFINER
STABLE
AS $$
  SELECT json_build_object(
    'whatsapp_number', whatsapp_number
  ) FROM public.contact_settings LIMIT 1;
$$;

-- Update RLS policy to restrict public access to contact_settings table
DROP POLICY IF EXISTS "Contact settings are publicly readable" ON public.contact_settings;

-- Create new restrictive policy - only authenticated users can read contact settings
CREATE POLICY "Only authenticated users can read contact settings" 
ON public.contact_settings 
FOR SELECT 
USING (auth.role() = 'authenticated');

-- Grant execute permissions on the public functions
GRANT EXECUTE ON FUNCTION public.get_whatsapp_number() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_contact_info() TO anon, authenticated;