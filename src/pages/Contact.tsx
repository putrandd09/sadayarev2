import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import WhatsAppCTA from '@/components/WhatsAppCTA';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    email: '',
    phone: ''
  });

  useEffect(() => {
    const fetchContactSettings = async () => {
      const { data } = await supabase
        .from('contact_settings')
        .select('admin_email, whatsapp_number')
        .single();
      
      if (data) {
        setContactInfo({
          email: data.admin_email,
          phone: data.whatsapp_number
        });
      }
    };

    fetchContactSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name || !form.email || !form.message) {
      toast({
        title: t('error'),
        description: t('required'),
        variant: 'destructive'
      });
      return;
    }

    if (!contactInfo.email) {
      toast({
        title: t('error'),
        description: language === 'id' 
          ? 'Email admin belum dikonfigurasi. Silakan hubungi administrator.' 
          : 'Admin email not configured. Please contact administrator.',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: form.name,
          email: form.email,
          message: form.message,
          adminEmail: contactInfo.email
        }
      });

      if (error) throw error;

      toast({
        title: t('messageSent'),
        description: language === 'id' 
          ? 'Terima kasih atas pesan Anda. Kami akan segera menghubungi Anda.' 
          : 'Thank you for your message. We will contact you soon.'
      });

      setForm({
        name: '',
        email: '',
        message: ''
      });
    } catch (error: any) {
      console.error('Contact form error:', error);
      toast({
        title: t('error'),
        description: language === 'id' 
          ? 'Gagal mengirim pesan. Silakan coba lagi.' 
          : 'Failed to send message. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/5 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="gradient-text">Hubungi</span> Kami
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/90 max-w-3xl mx-auto leading-relaxed">
              {language === 'id' 
                ? 'Mari berdiskusi tentang proyek digital impian Anda. Tim ahli kami siap membantu merealisasikan visi bisnis Anda.' 
                : 'Let\'s discuss your dream digital project. Our expert team is ready to help realize your business vision.'}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Mari <span className="gradient-text">Berkolaborasi</span>
                </h2>
                <p className="text-muted-foreground text-xl mb-8 leading-relaxed">
                  {language === 'id' 
                    ? 'Hubungi kami melalui informasi di bawah ini atau gunakan form kontak untuk memulai diskusi tentang project impian Anda.' 
                    : 'Contact us through the information below or use the contact form to start discussing your dream project.'}
                </p>
              </div>

              <div className="space-y-8">
                {contactInfo.email && (
                  <div className="floating-card p-6 flex items-center space-x-6 group hover:scale-105 smooth-transition">
                    <div className="w-16 h-16 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                      <Mail className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Email</h3>
                      <p className="text-muted-foreground text-lg">{contactInfo.email}</p>
                      <p className="text-sm text-muted-foreground/80 mt-1">
                        {language === 'id' ? 'Respons dalam 24 jam' : 'Response within 24 hours'}
                      </p>
                    </div>
                  </div>
                )}

                {contactInfo.phone && (
                <div className="floating-card p-6 flex items-center space-x-6 group hover:scale-105 smooth-transition">
                  <div className="w-16 h-16 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground text-lg mb-3">{contactInfo.phone}</p>
                    <p className="text-sm text-muted-foreground/80 mb-4">
                      {language === 'id' ? 'Chat langsung dengan tim kami' : 'Direct chat with our team'}
                    </p>
                    <WhatsAppCTA 
                      size="sm" 
                      variant="outline" 
                      pageSource="contact_whatsapp"
                      className="w-full"
                    />
                  </div>
                </div>
                )}

                <div className="floating-card p-6 flex items-center space-x-6 group hover:scale-105 smooth-transition">
                  <div className="w-16 h-16 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      {language === 'id' ? 'Lokasi' : 'Location'}
                    </h3>
                    <p className="text-muted-foreground text-lg">Jakarta, Indonesia</p>
                    <p className="text-sm text-muted-foreground/80 mt-1">
                      {language === 'id' ? 'Melayani klien di seluruh Indonesia' : 'Serving clients throughout Indonesia'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="floating-card p-8 rounded-3xl">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">
                  {language === 'id' ? 'Kirim Pesan' : 'Send Message'}
                </h2>
                <p className="text-muted-foreground">
                  {language === 'id' 
                    ? 'Ceritakan kebutuhan project Anda dan kami akan memberikan solusi terbaik' 
                    : 'Tell us about your project needs and we will provide the best solution'}
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t('name')} *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder={t('name')}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t('email')} *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder={t('email')}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    {t('message')} *
                  </label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder={language === 'id' ? 'Deskripsikan kebutuhan project Anda...' : 'Describe your project needs...'}
                    rows={5}
                    required
                    className="border-border/50 focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="w-full glass-card hover:shadow-2xl px-8 py-4 text-lg group smooth-transition"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"></div>
                      {language === 'id' ? 'Mengirim...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-3 group-hover:translate-x-1 transition-transform" />
                      {language === 'id' ? 'Kirim Pesan' : 'Send Message'}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;