import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface ContactSettings {
  id: string;
  admin_email: string;
  whatsapp_number: string;
}

export const AdminContact: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [formData, setFormData] = useState({
    admin_email: '',
    whatsapp_number: ''
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from('contact_settings')
      .select('*')
      .maybeSingle();

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      if (data) {
        setSettings(data);
        setFormData({
          admin_email: data.admin_email,
          whatsapp_number: data.whatsapp_number
        });
      }
    }
  };

  const handleSave = async () => {
    if (!formData.admin_email || !formData.whatsapp_number) {
      toast({ title: 'Error', description: 'All fields are required', variant: 'destructive' });
      return;
    }

    setLoading(true);

    let error;
    if (settings) {
      const { error: updateError } = await supabase
        .from('contact_settings')
        .update(formData)
        .eq('id', settings.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('contact_settings')
        .insert(formData);
      error = insertError;
    }

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Contact settings saved successfully!' });
      fetchSettings();
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Contact Settings</h2>
        <p className="text-muted-foreground">Manage your contact information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Admin Email</label>
            <Input
              type="email"
              placeholder="admin@company.com"
              value={formData.admin_email}
              onChange={(e) => setFormData({ ...formData, admin_email: e.target.value })}
            />
            <p className="text-xs text-muted-foreground mt-1">
              This email will receive messages from the contact form
            </p>
          </div>
          
          <div>
            <label className="text-sm font-medium">WhatsApp Number</label>
            <Input
              placeholder="+6281234567890"
              value={formData.whatsapp_number}
              onChange={(e) => setFormData({ ...formData, whatsapp_number: e.target.value })}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Include country code (e.g., +62 for Indonesia). This will be used for the WhatsApp float button.
            </p>
          </div>

          <Button 
            onClick={handleSave} 
            disabled={loading || !formData.admin_email || !formData.whatsapp_number}
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Settings</CardTitle>
        </CardHeader>
        <CardContent>
          {settings ? (
            <div className="space-y-2">
              <p><strong>Admin Email:</strong> {settings.admin_email}</p>
              <p><strong>WhatsApp Number:</strong> {settings.whatsapp_number}</p>
            </div>
          ) : (
            <p className="text-muted-foreground">No contact settings found. Please configure your contact information above.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};