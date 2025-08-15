import { supabase } from '@/integrations/supabase/client';

export const trackPageVisit = async (pagePath: string) => {
  try {
    const visitorData = {
      page_path: pagePath,
      visitor_ip: await getVisitorIP(),
      user_agent: navigator.userAgent,
      referrer: document.referrer || null
    };

    await supabase
      .from('page_visits')
      .insert([visitorData]);
  } catch (error) {
    console.error('Error tracking page visit:', error);
  }
};

export const trackWhatsAppClick = async (serviceTitle?: string, pageSource: string = 'unknown') => {
  try {
    const clickData = {
      service_title: serviceTitle || null,
      page_source: pageSource,
      visitor_ip: await getVisitorIP()
    };

    await supabase
      .from('whatsapp_clicks')
      .insert([clickData]);
  } catch (error) {
    console.error('Error tracking WhatsApp click:', error);
  }
};

const getVisitorIP = async (): Promise<string | null> => {
  try {
    // Using a simple IP service - in production you might want to use your own service
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    console.error('Error getting visitor IP:', error);
    return null;
  }
};