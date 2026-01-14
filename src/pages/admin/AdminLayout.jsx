// src/layouts/AdminLayout.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminHeader from '../../components/AdminHeader.jsx'

export default function AdminLayout() {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* 1. This stays: It's the navigation bar for all admin pages */}
      <AdminHeader />

      {/* 2. REMOVED: <Promotions /> 
         We remove it from here because App.jsx already loads it 
         via the <Outlet /> when the URL is /admin/promotions */}

      {/* 3. This is where CampaignBuilder or Promotions will render */}
      <main className="px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Outlet />
      </main>
    </div>
  )
}