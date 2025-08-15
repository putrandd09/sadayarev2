-- Create edge function for sending contact emails
CREATE OR REPLACE FUNCTION send_contact_email(
  sender_name TEXT,
  sender_email TEXT,
  message_content TEXT,
  admin_email TEXT
) RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result JSON;
BEGIN
  -- This function will be used by the edge function to validate data
  -- The actual email sending will be done by the edge function
  
  -- Validate inputs
  IF sender_name IS NULL OR sender_name = '' THEN
    RETURN json_build_object('error', 'Name is required');
  END IF;
  
  IF sender_email IS NULL OR sender_email = '' THEN
    RETURN json_build_object('error', 'Email is required');
  END IF;
  
  IF message_content IS NULL OR message_content = '' THEN
    RETURN json_build_object('error', 'Message is required');
  END IF;
  
  IF admin_email IS NULL OR admin_email = '' THEN
    RETURN json_build_object('error', 'Admin email not configured');
  END IF;
  
  -- Return success with email data
  RETURN json_build_object(
    'success', true,
    'data', json_build_object(
      'sender_name', sender_name,
      'sender_email', sender_email,
      'message_content', message_content,
      'admin_email', admin_email
    )
  );
END;
$$;