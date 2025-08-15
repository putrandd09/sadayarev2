import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  id: {
    // Navigation
    home: 'Beranda',
    services: 'Layanan',
    portfolio: 'Portfolio',
    blog: 'Blog',
    contact: 'Kontak',
    admin: 'Admin',
    login: 'Masuk',
    logout: 'Keluar',
    
    // Home page
    heroTitle: 'Selamat Datang di Perusahaan Kami',
    heroSubtitle: 'Solusi Terbaik untuk Bisnis Anda',
    heroDescription: 'Kami memberikan layanan terbaik untuk membantu mengembangkan bisnis Anda',
    learnMore: 'Pelajari Lebih Lanjut',
    
    // Services
    ourServices: 'Layanan Kami',
    servicesDescription: 'Kami menyediakan berbagai layanan berkualitas tinggi',
    
    // Portfolio
    ourPortfolio: 'Portfolio Kami',
    portfolioDescription: 'Lihat hasil karya terbaik kami',
    
    // Blog
    latestNews: 'Berita Terbaru',
    blogDescription: 'Artikel dan berita terkini dari kami',
    readMore: 'Baca Selengkapnya',
    
    // Contact
    contactUs: 'Hubungi Kami',
    contactDescription: 'Kami siap membantu Anda',
    name: 'Nama',
    email: 'Email',
    message: 'Pesan',
    send: 'Kirim',
    sending: 'Mengirim...',
    messageSent: 'Pesan berhasil dikirim!',
    
    // Common
    loading: 'Memuat...',
    error: 'Terjadi kesalahan',
    required: 'Wajib diisi',
    
    // Admin
    dashboard: 'Dashboard',
    manageContent: 'Kelola Konten',
    addNew: 'Tambah Baru',
    edit: 'Edit',
    delete: 'Hapus',
    save: 'Simpan',
    cancel: 'Batal',
    title: 'Judul',
    subtitle: 'Sub Judul',
    description: 'Deskripsi',
    content: 'Konten',
    image: 'Gambar',
    published: 'Publikasi',
    draft: 'Draft'
  },
  en: {
    // Navigation
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    blog: 'Blog',
    contact: 'Contact',
    admin: 'Admin',
    login: 'Login',
    logout: 'Logout',
    
    // Home page
    heroTitle: 'Welcome to Our Company',
    heroSubtitle: 'Best Solutions for Your Business',
    heroDescription: 'We provide the best services to help grow your business',
    learnMore: 'Learn More',
    
    // Services
    ourServices: 'Our Services',
    servicesDescription: 'We provide various high-quality services',
    
    // Portfolio
    ourPortfolio: 'Our Portfolio',
    portfolioDescription: 'See our best work',
    
    // Blog
    latestNews: 'Latest News',
    blogDescription: 'Latest articles and news from us',
    readMore: 'Read More',
    
    // Contact
    contactUs: 'Contact Us',
    contactDescription: 'We are ready to help you',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    sending: 'Sending...',
    messageSent: 'Message sent successfully!',
    
    // Common
    loading: 'Loading...',
    error: 'An error occurred',
    required: 'Required',
    
    // Admin
    dashboard: 'Dashboard',
    manageContent: 'Manage Content',
    addNew: 'Add New',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    title: 'Title',
    subtitle: 'Subtitle',
    description: 'Description',
    content: 'Content',
    image: 'Image',
    published: 'Published',
    draft: 'Draft'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['id']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};