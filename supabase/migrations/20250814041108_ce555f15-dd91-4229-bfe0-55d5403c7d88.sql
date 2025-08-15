-- Add role column to admin_profiles table
ALTER TABLE public.admin_profiles 
ADD COLUMN role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('master_admin', 'admin'));

-- Update the first admin to be master_admin (if any exists)
UPDATE public.admin_profiles 
SET role = 'master_admin' 
WHERE id = (SELECT id FROM public.admin_profiles ORDER BY created_at ASC LIMIT 1);

-- Create function to check if user is master admin
CREATE OR REPLACE FUNCTION public.is_master_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_profiles 
    WHERE user_id = user_uuid AND role = 'master_admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Create function to get current user role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT AS $$
BEGIN
  RETURN (
    SELECT role FROM public.admin_profiles 
    WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;