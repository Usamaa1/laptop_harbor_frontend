// src/pages/Login.js
import React, { useState } from 'react';
import api from '../api/api';

export default function Login() {
  const [form, setForm] = useState({ usernameOrEmail: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/User/login', form);
      if (res.data.roles.includes('Admin')) {
        localStorage.setItem('accessToken', res.data.token);
        window.location.href = '/dashboard';
      }
    } catch (err) { alert("Invalid Admin Credentials"); }
  };

  return (
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6">
      <div className="w-full max-w-md fade-in">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-slate-800">Laptop Harbour</h1>
            <p className="text-slate-500 mt-2">Sign in to manage your store</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Username or Email</label>
              <input 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                type="text" 
                placeholder="admin@example.com" 
                onChange={e => setForm({...form, usernameOrEmail: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <input 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                type="password" 
                placeholder="••••••••"
                onChange={e => setForm({...form, password: e.target.value})} 
              />
            </div>
            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}