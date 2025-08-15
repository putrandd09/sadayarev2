import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { trackWhatsAppClick } from '@/lib/analytics';

const WhatsAppFloat: React.FC = () => {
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

  if (!whatsappNumber) return null;

  const handleWhatsAppClick = async () => {
    // Track the click
    await trackWhatsAppClick(undefined, 'float_button');
    
    const message = encodeURIComponent('Halo, saya ingin bertanya tentang layanan Anda.');
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="whatsapp-float flex items-center justify-center"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={30} />
    </button>
  );
};

export default WhatsAppFloat;