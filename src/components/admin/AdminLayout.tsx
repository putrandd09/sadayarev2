import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { LogOut, Menu, Globe } from 'lucide-react';

const AdminLayout: React.FC = () => {
  const { user, signOut } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleLanguageToggle = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  if (!user) {
    return null;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AdminSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="flex items-center gap-2">
                  <Menu className="h-4 w-4" />
                </SidebarTrigger>
                <div>
                  <h1 className="text-xl font-semibold">
                    {location.pathname === '/admin' ? 'Dashboard' : 
                     location.pathname.includes('/homepage') ? 'Homepage Management' :
                     location.pathname.includes('/services') ? 'Services Management' :
                     location.pathname.includes('/portfolio') ? 'Portfolio Management' :
                     location.pathname.includes('/blog') ? 'Blog Management' :
                     location.pathname.includes('/contact') ? 'Contact Settings' : 'Admin Panel'}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Welcome back, {user.user_metadata?.name || user.email}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={handleLanguageToggle} className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="text-sm font-medium">{language.toUpperCase()}</span>
                </Button>
                
                <Button variant="outline" onClick={handleSignOut} className="flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;