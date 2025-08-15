import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { ExternalLink, Eye, ArrowRight } from 'lucide-react';
import WhatsAppCTA from '@/components/WhatsAppCTA';

interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  demo_url?: string;
}

const Portfolio: React.FC = () => {
  const { language, t } = useLanguage();
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      const { data } = await supabase
        .from('portfolio')
        .select('*')
        .eq('language', language)
        .order('sort_order', { ascending: true });
      
      if (data) {
        setPortfolioItems(data);
      }
      setLoading(false);
    };

    fetchPortfolio();
  }, [language]);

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
          <div className="absolute top-20 right-10 w-40 h-40 bg-white/5 rounded-full animate-pulse-glow"></div>
          <div className="absolute bottom-20 left-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              Portfolio <span className="gradient-text">Masterpiece</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/90 max-w-3xl mx-auto leading-relaxed">
              Koleksi karya terbaik yang menunjukkan keahlian dan dedikasi tim kami
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {portfolioItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-32 h-32 mx-auto mb-8 company-gradient rounded-full flex items-center justify-center glow-effect">
                <Eye className="h-16 w-16 text-white" />
              </div>
              <p className="text-muted-foreground text-xl">
                {language === 'id' ? 'Portfolio segera hadir!' : 'Portfolio coming soon!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioItems.map((item, index) => (
                <div key={item.id} className="floating-card group animate-fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                  <Card className="h-full overflow-hidden rounded-3xl border-0 glass-card flex flex-col">
                    <div className="aspect-video w-full overflow-hidden flex-shrink-0">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                      />
                    </div>
                    <CardHeader className="pb-3 flex-shrink-0">
                      <CardTitle className="text-2xl group-hover:gradient-text smooth-transition break-words">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      {item.description && (
                        <div className="text-muted-foreground leading-relaxed text-base space-y-3 flex-1 break-words overflow-hidden mb-6">
                          {item.description.split('\n').map((paragraph, idx) => (
                            <p key={idx} className="break-words">{paragraph}</p>
                          ))}
                        </div>
                      )}
                      <div className="mt-auto pt-4 border-t border-border/50 flex-shrink-0">
                        {item.demo_url ? (
                          <a 
                            href={item.demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary font-medium group-hover:translate-x-2 smooth-transition hover:text-primary/80"
                          >
                            Lihat Demo <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        ) : (
                          <span className="text-muted-foreground/60 font-medium">
                            Demo segera hadir
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Development Services */}
      <section className="py-24 bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Mengapa Memilih <span className="gradient-text">Layanan Kami?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dengan pengalaman bertahun-tahun dalam pengembangan software, kami siap menghadirkan solusi terbaik untuk bisnis Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="floating-card p-8 text-center group">
              <div className="w-16 h-16 mx-auto mb-6 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Teknologi Terdepan</h3>
              <p className="text-muted-foreground">
                Menggunakan framework dan teknologi terbaru untuk memastikan aplikasi yang modern, cepat, dan scalable
              </p>
            </div>

            <div className="floating-card p-8 text-center group">
              <div className="w-16 h-16 mx-auto mb-6 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Keamanan Terjamin</h3>
              <p className="text-muted-foreground">
                Setiap aplikasi dibangun dengan standar keamanan tinggi untuk melindungi data dan privasi pengguna
              </p>
            </div>

            <div className="floating-card p-8 text-center group">
              <div className="w-16 h-16 mx-auto mb-6 company-gradient rounded-2xl flex items-center justify-center glow-effect group-hover:scale-110 smooth-transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 11-9.75 9.75A9.75 9.75 0 0112 2.25z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Support 24/7</h3>
              <p className="text-muted-foreground">
                Tim support profesional siap membantu Anda kapan saja dengan respon time yang cepat
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Proses <span className="gradient-text">Pengembangan</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Metodologi pengembangan yang terstruktur untuk hasil maksimal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto company-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold glow-effect group-hover:scale-110 smooth-transition">
                  01
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-transparent hidden lg:block"></div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Analisis Kebutuhan</h3>
              <p className="text-muted-foreground">
                Memahami secara mendalam kebutuhan bisnis dan ekspektasi klien
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto company-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold glow-effect group-hover:scale-110 smooth-transition">
                  02
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-transparent hidden lg:block"></div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Desain & Prototype</h3>
              <p className="text-muted-foreground">
                Merancang user interface dan experience yang optimal untuk pengguna
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto company-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold glow-effect group-hover:scale-110 smooth-transition">
                  03
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-transparent hidden lg:block"></div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Development</h3>
              <p className="text-muted-foreground">
                Pengembangan aplikasi dengan standar kode berkualitas tinggi
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto company-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold glow-effect group-hover:scale-110 smooth-transition">
                  04
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Testing & Deploy</h3>
              <p className="text-muted-foreground">
                Quality assurance menyeluruh sebelum aplikasi diluncurkan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-40 h-40 bg-white/5 rounded-full animate-pulse-glow"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Siap Memulai Proyek <span className="gradient-text">Impian Anda?</span>
          </h2>
          <p className="text-xl text-blue-100/90 mb-10 max-w-2xl mx-auto">
            Mari diskusikan ide Anda dan wujudkan menjadi aplikasi yang luar biasa. Tim ahli kami siap membantu merealisasikan visi digital Anda.
          </p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <WhatsAppCTA 
               size="lg" 
               variant="primary" 
               pageSource="portfolio_cta"
               className="glass-card hover:shadow-2xl px-10 py-5 text-xl"
             />
             <Link to="/services">
               <Button size="lg" variant="secondary" className="glass-card bg-white/20 text-white border border-white/40 hover:bg-white hover:text-primary hover:shadow-2xl smooth-transition px-10 py-5 text-xl font-semibold">
                 Lihat Layanan
               </Button>
             </Link>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;