import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { trackPageVisit, trackWhatsAppClick } from '@/lib/analytics';
import { ArrowRight, Sparkles } from 'lucide-react';
import WhatsAppCTA from '@/components/WhatsAppCTA';

interface Service {
  id: string;
  title: string;
  description: string;
  image_url?: string;
}

const Services: React.FC = () => {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      // Track page visit
      trackPageVisit('/services');
      
      // Fetch services
      const { data: servicesData } = await supabase
        .from('services')
        .select('*')
        .eq('language', language)
        .order('sort_order', { ascending: true });
      
      // Fetch contact settings for WhatsApp number
      const { data: contactData } = await supabase
        .from('contact_settings')
        .select('whatsapp_number')
        .single();
      
      if (servicesData) {
        setServices(servicesData);
      }
      
      if (contactData) {
        setWhatsappNumber(contactData.whatsapp_number);
      }
      
      setLoading(false);
    };

    fetchData();
  }, [language]);

  const handleWhatsAppClick = async (serviceTitle: string) => {
    // Track the WhatsApp click
    await trackWhatsAppClick(serviceTitle, 'services');
    
    const message = encodeURIComponent(`Halo, saya tertarik dengan layanan ${serviceTitle}. Bisa dijelaskan lebih detail?`);
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t('loading')}</p>
        </div>
      </div>
    );
  }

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
              <span className="gradient-text">Layanan</span> Profesional
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/90 max-w-3xl mx-auto leading-relaxed">
              Solusi digital premium yang disesuaikan dengan kebutuhan bisnis Anda
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-32 h-32 mx-auto mb-8 company-gradient rounded-full flex items-center justify-center">
                <Sparkles className="h-16 w-16 text-white" />
              </div>
              <p className="text-muted-foreground text-xl">
                {language === 'id' ? 'Layanan akan segera hadir!' : 'Services coming soon!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={service.id} className="floating-card group animate-fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                  <Card className="h-full overflow-hidden rounded-3xl border-0 glass-card flex flex-col">
                    {service.image_url && (
                      <div className="aspect-video w-full overflow-hidden flex-shrink-0">
                        <img
                          src={service.image_url}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                        />
                      </div>
                    )}
                    <CardHeader className="pb-3 flex-shrink-0">
                      <CardTitle className="text-2xl group-hover:gradient-text smooth-transition break-words">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <div className="text-muted-foreground leading-relaxed text-base space-y-3 flex-1 break-words overflow-hidden">
                        {service.description.split('\n').map((paragraph, idx) => (
                          <p key={idx} className="break-words">{paragraph}</p>
                        ))}
                      </div>
                      <div className="mt-6 pt-4 border-t border-border/50 flex-shrink-0">
                        <WhatsAppCTA 
                          serviceTitle={service.title}
                          pageSource="services_card"
                          className="w-full"
                          variant="primary"
                          size="sm"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Mengapa Memilih <span className="gradient-text">Layanan Kami?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Kami berkomitmen memberikan solusi terbaik dengan standar kualitas internasional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
              icon: '🏆',
              title: 'Pengalaman 8+ Tahun',
              description: 'Tim berpengalaman dengan track record sukses dalam mengembangkan solusi digital untuk berbagai industri'
            }, {
              icon: '⚡',
              title: 'Teknologi Terdepan',
              description: 'Menggunakan teknologi terbaru dan framework modern untuk memastikan performa optimal dan keamanan maksimal'
            }, {
              icon: '🎯',
              title: 'Solusi Kustomisasi',
              description: 'Setiap project disesuaikan dengan kebutuhan spesifik bisnis Anda untuk hasil yang maksimal'
            }, {
              icon: '💎',
              title: 'Kualitas Premium',
              description: 'Standar kualitas tinggi dengan testing menyeluruh untuk memastikan produk yang reliable dan robust'
            }, {
              icon: '🚀',
              title: 'Delivery Tepat Waktu',
              description: 'Komitmen menyelesaikan project sesuai timeline yang disepakati tanpa mengorbankan kualitas'
            }, {
              icon: '🤝',
              title: 'Support Berkelanjutan',
              description: 'Dukungan teknis dan maintenance berkelanjutan untuk memastikan sistem selalu optimal'
            }].map((feature, index) => (
              <div key={index} className="floating-card text-center p-8 rounded-2xl bg-card border animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Proses Kerja</span> Profesional
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Metodologi terstruktur untuk memastikan hasil yang optimal dan kepuasan maksimal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[{
              step: '01',
              title: 'Konsultasi & Analisis',
              description: 'Memahami kebutuhan bisnis Anda secara mendalam'
            }, {
              step: '02', 
              title: 'Perencanaan & Strategi',
              description: 'Merancang solusi terbaik dengan timeline yang jelas'
            }, {
              step: '03',
              title: 'Pengembangan & Testing',
              description: 'Implementasi dengan standar kualitas tinggi'
            }, {
              step: '04',
              title: 'Deployment & Support',
              description: 'Go-live dan dukungan berkelanjutan'
            }].map((process, index) => (
              <div key={index} className="relative animate-fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="floating-card p-8 rounded-2xl bg-card border text-center">
                  <div className="w-16 h-16 mx-auto mb-6 company-gradient rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{process.step}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                </div>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary h-8 w-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Dipercaya Oleh <span className="text-blue-200">Banyak Klien</span>
            </h2>
            <p className="text-xl text-blue-100/90 max-w-3xl mx-auto">
              Pencapaian yang membuktikan komitmen kami terhadap excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{
              number: '500+',
              label: 'Klien Puas',
              description: 'Dari berbagai industri'
            }, {
              number: '150+',
              label: 'Project Selesai',
              description: 'Dengan hasil sempurna'
            }, {
              number: '99%',
              label: 'Client Retention',
              description: 'Tingkat kepuasan tinggi'
            }, {
              number: '24/7',
              label: 'Technical Support',
              description: 'Dukungan berkelanjutan'
            }].map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-100">{stat.number}</div>
                <div className="text-lg font-semibold mb-1 text-white">{stat.label}</div>
                <div className="text-sm text-blue-200/80">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <div className="floating-card p-12 rounded-3xl bg-card border">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Siap Memulai <span className="gradient-text">Project Anda?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Konsultasikan kebutuhan digital Anda dengan tim expert kami. 
              Dapatkan solusi terbaik yang disesuaikan dengan bisnis Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppCTA 
                size="lg" 
                variant="primary" 
                pageSource="services_cta"
                className="glass-card hover:shadow-2xl px-10 py-5 text-xl"
              />
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="glass-card border-border/50 hover:bg-accent px-10 py-5 text-xl smooth-transition">
                  Lihat Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;