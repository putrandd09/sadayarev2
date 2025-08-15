import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminHomepage } from '@/components/admin/AdminHomepage';
import { AdminServices } from '@/components/admin/AdminServices';
import { AdminPortfolio } from '@/components/admin/AdminPortfolio';
import { AdminBlog } from '@/components/admin/AdminBlog';
import { AdminContact } from '@/components/admin/AdminContact';
import AdminUsers from '@/components/admin/AdminUsers';

const Admin: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="homepage" element={<AdminHomepage />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="portfolio" element={<AdminPortfolio />} />
        <Route path="blog" element={<AdminBlog />} />
        <Route path="contact" element={<AdminContact />} />
        <Route path="users" element={<AdminUsers />} />
      </Route>
    </Routes>
  );
};

export default Admin;