import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { trackWhatsAppClick } from '@/lib/analytics';

interface WhatsAppCTAProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  serviceTitle?: string;
  pageSource?: string;
}

const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({ 
  size = 'md', 
  variant = 'primary',
  className = '',
  serviceTitle,
  pageSource = 'cta_button'
}) => {
  const { language } = useLanguage();
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');

  useEffect(() => {
    const fetchContactSettings = async () => {
      const { data } = await supabase
        .from('contact_settings')
        .select('whatsapp_number')
        .single();
      
      if (data) {
        setWhatsappNumber(data.whatsapp_number);
      }
    };

    fetchContactSettings();
  }, []);

  const handleWhatsAppClick = async () => {
    // Track the click
    await trackWhatsAppClick(serviceTitle, pageSource);
    
    const message = encodeURIComponent(
      language === 'id' 
        ? 'Halo, saya ingin konsultasi gratis tentang layanan digital yang Anda tawarkan.'
        : 'Hello, I would like a free consultation about the digital services you offer.'
    );
    const url = `https://wa.me/${effectiveNumber.replace(/[^0-9]/g, '')}?text=${message}`;
    window.open(url, '_blank');
  };

  // Always show button, use fallback number if needed
  const effectiveNumber = whatsappNumber || '+6281234567890';

  const buttonText = language === 'id' ? 'Konsultasi Gratis' : 'Free Consultation';
  
  const sizeClasses = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg'
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      variant={variant as any}
      size={size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'default'}
      className={`${sizeClasses[size]} ${className} group relative overflow-hidden`}
    >
      <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
      {buttonText}
      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
    </Button>
  );
};

export default WhatsAppCTA;