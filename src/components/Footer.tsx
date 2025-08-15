import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
const Footer: React.FC = () => {
  const {
    t
  } = useLanguage();
  const [contactInfo, setContactInfo] = useState({
    email: '',
    phone: ''
  });
  useEffect(() => {
    const fetchContactSettings = async () => {
      const {
        data
      } = await supabase.from('contact_settings').select('admin_email, whatsapp_number').single();
      if (data) {
        setContactInfo({
          email: data.admin_email,
          phone: data.whatsapp_number
        });
      }
    };
    fetchContactSettings();
  }, []);
  return <footer className="bg-muted/30 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold company-gradient bg-clip-text text-transparent mb-4">SADAYA</h3>
            <p className="text-muted-foreground mb-4">
              {t('heroDescription')}
            </p>
            <div className="space-y-2">
              {contactInfo.email && <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail size={16} />
                  <span>{contactInfo.email}</span>
                </div>}
              {contactInfo.phone && <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Phone size={16} />
                  <span>{contactInfo.phone}</span>
                </div>}
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('navigation')}</h4>
            <div className="space-y-2">
              <a href="/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('home')}
              </a>
              <a href="/services" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('services')}
              </a>
              <a href="/portfolio" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('portfolio')}
              </a>
              <a href="/blog" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('blog')}
              </a>
              <a href="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('contact')}
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">{t('ourServices')}</h4>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Web Development</p>
              <p className="text-sm text-muted-foreground">Mobile Apps</p>
              <p className="text-sm text-muted-foreground">AI  &amp; Mechine Learning</p>
              <p className="text-sm text-muted-foreground">IT Consulting</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PT SADAYA DIGITAL INDONESIA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;