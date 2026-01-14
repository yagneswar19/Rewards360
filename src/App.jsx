import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
 
// General Components
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ForgotPassword from './components/ForgotPassword.jsx';
 
// Context
import { CustomerProvider } from './context/CustomerContext.jsx';
 
// Layouts
import AdminLayout from './pages/admin/AdminLayout.jsx';
 
// Pages
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ProfileDashboard from './pages/ProfileDashboard.jsx';
import Offers from './pages/Offers.jsx';
import Redeem from './pages/Redeem.jsx';
import Redemptions from './pages/Redemptions.jsx';
import Transactions from './pages/Transactions.jsx';
import Profile from './pages/Profile.jsx';
 
// Admin Pages
import Promotions from './pages/admin/promotions/Promotions.jsx';
 
import CampaignReview from './pages/admin/promotions/campaigns/CampaignReview.jsx';
import CampaignBuilder from './pages/admin/promotions/campaigns/CampaignBuilder.jsx';
import AudienceSegmentation from './pages/admin/promotions/campaigns/AudienceSegmentation.jsx';
import PerformanceDashboard from './pages/admin/promotions/analytics/PerformanceDashboard.jsx'
import CampaignDetail from './pages/admin/promotions/analytics/CampaignDetail.jsx';
import CampaignAnalytics from './pages/admin/promotions/analytics/CampaignAnalytics.jsx';
 
const CustomerLayout = () => (
  <>
    <Header />
    <main className="py-6 container-responsive-lg min-h-[calc(100vh-8rem)]">
      <Outlet />
    </main>
    <Footer />
  </>
);
 
export default function App() {
  return (
    <CustomerProvider>
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<ProfileDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/redeem/:promoId" element={<Redeem />} />
          <Route path="/redemptions" element={<Redemptions />} />
          <Route path="/transactions" element={<Transactions />} />
        </Route>
 
        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="promotions" replace />} />
          <Route path="promotions" element={<Promotions />} />
          {/* Path: /admin/campaign-builder */}
          <Route path="offers" element={<Offers />} />
          <Route path="campaign-builder" element={<CampaignBuilder/>} />
          <Route path="campaign-review" element={<CampaignReview />} />
       {/*  />
                   
                    <Route path="/promotions/performance" element={<PerformanceDashboard />} />
                   
                    <Route path="/promotions/detail/:id" element={<CampaignDetail />} /> */}
          <Route path="analytics" element={<CampaignAnalytics />} />
         
        </Route>
 
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CustomerProvider>
  );
} 
 