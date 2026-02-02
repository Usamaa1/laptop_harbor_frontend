import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

const AdminSignup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phoneNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', isError: false });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', isError: false });

    try {
      // Hits your api/User/signup endpoint
      const response = await api.post('/User/signup', formData);
      
      setMessage({ text: 'Admin account created! Check email for OTP.', isError: false });
      
      // Since your controller requires email verification, 
      // we store the userId to use on the verification page.
      localStorage.setItem('pendingVerifyUserId', response.data.userId);
      
      setTimeout(() => navigate('/verify-email'), 2000);
    } catch (err) {
      setMessage({ 
        text: err.response?.data?.message || 'Signup failed', 
        isError: true 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Create Admin Account</h2>
        
        {message.text && (
          <div className={`p-3 rounded-lg mb-4 text-sm ${message.isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input name="firstName" placeholder="First Name" onChange={handleChange} className="border p-2 rounded-lg" required />
            <input name="lastName" placeholder="Last Name" onChange={handleChange} className="border p-2 rounded-lg" required />
          </div>
          <input name="username" placeholder="Username" onChange={handleChange} className="w-full border p-2 rounded-lg" required />
          <input name="email" type="email" placeholder="Email Address" onChange={handleChange} className="w-full border p-2 rounded-lg" required />
          <input name="phoneNumber" placeholder="Phone Number" onChange={handleChange} className="w-full border p-2 rounded-lg" required />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 rounded-lg" required />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold hover:bg-indigo-700 transition disabled:bg-indigo-300"
          >
            {loading ? 'Processing...' : 'Register Admin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminSignup;