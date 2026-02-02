import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden">
        {/* Top Header Placeholder (Optional) */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-end">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600">Admin User</span>
            <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200" />
          </div>
        </header>
        
        {/* Page Content */}
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;