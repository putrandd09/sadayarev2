import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    language,
    setLanguage,
    t
  } = useLanguage();
  const {
    user,
    signOut
  } = useAuth();
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const handleLanguageToggle = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };
  const handleSignOut = async () => {
    await signOut();
  };
  return <nav className="glass-card sticky top-0 z-50 w-full border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center group">
              <img src="/lovable-uploads/b602522a-b4b1-40a3-b114-4b047176955e.png" alt="SADAYA Tech Solutions logo" className="h-36 w-auto hover:scale-105 transition-all duration-300 " />
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            <Link to="/" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}>
              {t('home')}
            </Link>
            <Link to="/services" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/services') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}>
              {t('services')}
            </Link>
            <Link to="/portfolio" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/portfolio') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}>
              {t('portfolio')}
            </Link>
            <Link to="/blog" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/blog') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}>
              {t('blog')}
            </Link>
            <Link to="/contact" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/contact') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}>
              {t('contact')}
            </Link>
            
            <div className="ml-4 flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={handleLanguageToggle} className="glass-card px-3 py-2 hover:bg-white/10 transition-all duration-300">
                <Globe size={16} className="mr-1" />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </Button>
            </div>

            {user && location.pathname.startsWith('/admin') && <Button variant="outline" size="sm" onClick={handleSignOut}>
                {t('logout')}
              </Button>}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={handleLanguageToggle} className="glass-card px-3 py-2 hover:bg-white/10">
              <Globe size={16} />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="glass-card px-3 py-2 hover:bg-white/10">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && <div className="md:hidden animate-fade-in">
            <div className="px-4 pt-4 pb-6 space-y-2 glass-card border-t border-white/10 backdrop-blur-xl">
              <Link to="/" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${isActive('/') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {t('home')}
              </Link>
              <Link to="/services" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${isActive('/services') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {t('services')}
              </Link>
              <Link to="/portfolio" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${isActive('/portfolio') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {t('portfolio')}
              </Link>
              <Link to="/blog" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${isActive('/blog') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {t('blog')}
              </Link>
              <Link to="/contact" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${isActive('/contact') ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {t('contact')}
              </Link>
              
              <div className="pt-4 border-t border-border/40">
                {user && location.pathname.startsWith('/admin') && <Button variant="outline" className="w-full" onClick={() => {
              handleSignOut();
              setIsOpen(false);
            }}>
                    {t('logout')}
                  </Button>}
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navbar;