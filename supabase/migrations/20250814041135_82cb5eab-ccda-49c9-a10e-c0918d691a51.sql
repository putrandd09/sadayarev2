-- Fix security issues - update functions with proper search_path
CREATE OR REPLACE FUNCTION public.is_master_admin(user_uuid UUID)
RETURNS BOOLEAN 
LANGUAGE plpgsql 
SECURITY DEFINER 
STABLE
SET search_path = ''
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_profiles 
    WHERE user_id = user_uuid AND role = 'master_admin'
  );
END;
$$;

-- Update get_current_user_role function with proper search_path
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT 
LANGUAGE plpgsql 
SECURITY DEFINER 
STABLE
SET search_path = ''
AS $$
BEGIN
  RETURN (
    SELECT role FROM public.admin_profiles 
    WHERE user_id = auth.uid()
  );
END;
$$;