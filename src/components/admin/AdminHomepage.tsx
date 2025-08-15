import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

export const AdminHomepage: React.FC = () => {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState({
    title: '', 
    subtitle: '', 
    description: '' 
  });

  useEffect(() => {
    fetchContent();
  }, [language]);

  const fetchContent = async () => {
    const { data } = await supabase
      .from('homepage_content')
      .select('*')
      .eq('language', language)
      .single();
    
    if (data) {
      setContent({
        title: data.title || '',
        subtitle: data.subtitle || '',
        description: data.description || ''
      });
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase
      .from('homepage_content')
      .upsert({
        language,
        ...content
      }, { onConflict: 'language' });

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Content updated successfully!' });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Homepage Content</h2>
        <p className="text-muted-foreground">
          Manage homepage content for {language === 'id' ? 'Indonesian' : 'English'} language
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'id' ? 'Indonesian' : 'English'} Content
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Title"
            value={content.title}
            onChange={(e) => setContent(prev => ({
              ...prev,
              title: e.target.value
            }))}
          />
          <Input
            placeholder="Subtitle"
            value={content.subtitle}
            onChange={(e) => setContent(prev => ({
              ...prev,
              subtitle: e.target.value
            }))}
          />
          <Textarea
            placeholder="Description"
            value={content.description}
            onChange={(e) => setContent(prev => ({
              ...prev,
              description: e.target.value
            }))}
            rows={4}
          />
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Content'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};