import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Globe, Smartphone, Brain, Users, Clock, Shield, HeadphonesIcon, CheckCircle, Award, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import WhatsAppCTA from '@/components/WhatsAppCTA';
interface HomeContent {
  title: string;
  subtitle: string;
  description: string;
}
const Home: React.FC = () => {
  const {
    language
  } = useLanguage();
  const [content, setContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchContent = async () => {
      const {
        data
      } = await supabase.from('homepage_content').select('*').eq('language', language).single();
      if (data) {
        setContent(data);
      }
      setLoading(false);
    };
    fetchContent();
  }, [language]);
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Memuat...</p>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background">
      {/* Hero Section - Modern & Stunning */}
      <section className="hero-gradient text-white py-20 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-20 h-20 bg-white/5 rounded-full animate-float" style={{
          animationDelay: '2s'
        }}></div>
          <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-white/5 rounded-full animate-float" style={{
          animationDelay: '4s'
        }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="text-center">
            <div className="animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                 <span className="block mb-2">{content?.title || 'Transformasi Digital Yang Menghasilkan'}</span>
                 <span className="gradient-text">ROI Hingga 300%</span>
               </h1>
               <p className="text-xl md:text-3xl mb-6 text-blue-100/90 font-light">
                 {content?.subtitle || 'Dari Startup Hingga Enterprise - Kami Wujudkan Visi Digital Anda Menjadi Keuntungan Nyata'}
               </p>
               <p className="text-lg mb-12 text-blue-200/80 max-w-3xl mx-auto leading-relaxed">
                 {content?.description || 'Bergabunglah dengan 500+ perusahaan yang telah meningkatkan revenue hingga 300% melalui solusi teknologi kami. Dari aplikasi yang mengotomatisasi proses bisnis hingga platform e-commerce yang mengkonversi visitor menjadi pelanggan setia.'}
               </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in" style={{
            animationDelay: '0.5s'
          }}>
              <WhatsAppCTA 
                size="lg" 
                variant="primary" 
                pageSource="home_hero"
                className="glass-card hover:shadow-2xl px-10 py-5 text-xl"
              />
              <Link to="/services">
                <Button size="lg" variant="outline" className="font-semibold text-lg border-white text-white hover:bg-white hover:text-primary">
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Enhanced */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            number: "500+",
            label: "Happy Clients",
            icon: Users
          }, {
            number: "150+",
            label: "Projects Delivered",
            icon: CheckCircle
          }, {
            number: "8+",
            label: "Years of Excellence",
            icon: Award
          }, {
            number: "24/7",
            label: "Technical Support",
            icon: HeadphonesIcon
          }].map((stat, index) => <div key={index} className="text-center floating-card p-8 rounded-2xl animate-fade-in-up" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <div className="w-16 h-16 mx-auto mb-4 company-gradient rounded-full flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Services Preview - Modern Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
               Solusi Yang Terbukti <span className="gradient-text">Meningkatkan Profit</span>
             </h2>
             <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
               Jangan biarkan kompetitor unggul. Raih keunggulan dengan teknologi yang mengubah cara Anda berbisnis
             </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[{
             icon: Globe,
             title: "Website & Aplikasi Web",
             description: "Platform digital yang mengubah visitor menjadi customer. Sistem terintegrasi yang menghemat waktu operasional hingga 80%",
            gradient: "from-blue-500 to-purple-600"
          }, {
             icon: Smartphone,
             title: "Aplikasi Mobile", 
             description: "Aplikasi yang membuat pelanggan loyal dan meningkatkan engagement. Reach pasar yang lebih luas dengan teknologi mobile-first",
            gradient: "from-purple-500 to-pink-600"
          }, {
             icon: Brain,
             title: "Otomatisasi & AI",
             description: "Sistem cerdas yang bekerja 24/7 untuk bisnis Anda. Prediksi trend pasar, otomatisasi customer service, dan insights mendalam",
            gradient: "from-pink-500 to-red-600"
          }].map((service, index) => <div key={index} className="floating-card group cursor-pointer animate-fade-in-up" style={{
            animationDelay: `${index * 0.3}s`
          }}>
                <div className="relative p-8 rounded-3xl overflow-hidden h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 smooth-transition`}></div>
                  <div className="relative z-10">
                    <div className={`w-20 h-20 mb-6 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center glow-effect`}>
                      <service.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text smooth-transition">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">{service.description}</p>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Portfolio Preview - Visual Impact */}
      <section className="py-24 bg-gradient-to-b from-muted/10 to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
             <h2 className="text-4xl md:text-6xl font-bold mb-6">
               Klien Kami <span className="gradient-text">Berkembang Pesat</span>
             </h2>
             <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
               Lihat bagaimana teknologi kami mengubah bisnis klien dari yang struggling menjadi market leader
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
             title: "Toko Online Premium",
             category: "Revenue +250%",
            gradient: "from-blue-600 to-purple-700"
          }, {
             title: "Fintech Startup",
             category: "10x User Growth",
            gradient: "from-purple-600 to-pink-700"
          }, {
             title: "Customer Service AI",
             category: "Cost Reduction 70%",
            gradient: "from-pink-600 to-red-700"
          }].map((project, index) => <div key={index} className="floating-card group cursor-pointer animate-fade-in-up" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}></div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 smooth-transition"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
                      <p className="text-white/80 text-lg">{project.category}</p>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
          
          <div className="text-center mt-16 animate-fade-in">
            <Link to="/portfolio">
              <Button size="lg" variant="default" className="text-lg group">
                View Our Portfolio
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Feature Rich */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
             <h2 className="text-4xl md:text-6xl font-bold mb-6">
               Mengapa <span className="gradient-text">Sadaya Tech?</span>
             </h2>
             <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
               500+ klien memilih kami karena hasil yang terukur, bukan sekedar janji kosong
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
             icon: Users,
             title: "Tim Berpengalaman",
             description: "Developer senior dengan track record mengerjakan project multinational. Tidak perlu training lama",
            color: "from-blue-500 to-cyan-500"
          }, {
             icon: Clock,
             title: "Tepat Waktu, Tanpa Drama",
             description: "Sistem project management yang proven. Update progress real-time, tidak ada surprise di akhir",
            color: "from-cyan-500 to-teal-500"
          }, {
             icon: Shield,
             title: "Keamanan Bank-Level",
             description: "Data bisnis Anda aman dengan enkripsi military-grade. Compliance dengan standar internasional",
            color: "from-teal-500 to-green-500"
          }, {
             icon: HeadphonesIcon,
             title: "Support Tanpa Batas",
             description: "Tim technical support 24/7 via WhatsApp. Masalah technical tidak pernah mengganggu bisnis Anda",
            color: "from-green-500 to-blue-500"
          }].map((feature, index) => <div key={index} className="text-center floating-card p-8 rounded-3xl animate-fade-in-up" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center glow-effect`}>
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section - Powerful & Compelling */}
      <section className="py-24 hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-40 h-40 bg-white/5 rounded-full animate-pulse-glow"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/5 rounded-full animate-bounce-gentle"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-in-up">
           <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
             Jangan Biarkan Kompetitor <span className="text-white">Unggul Lebih Lama</span>
           </h2>
           <p className="text-xl md:text-2xl text-blue-100/90 mb-12 max-w-3xl mx-auto leading-relaxed">
             Setiap hari menunda = kehilangan revenue. Konsultasi gratis 30 menit untuk strategi transformasi digital yang tepat untuk bisnis Anda.
           </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <WhatsAppCTA 
              size="lg" 
              variant="primary" 
              pageSource="home_cta"
              className="glass-card hover:shadow-2xl px-10 py-5 text-xl"
            />
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="text-xl font-semibold border-white text-white hover:bg-white hover:text-primary">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>;
};
export default Home;