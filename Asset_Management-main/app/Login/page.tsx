'use client'

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from '@/redux/userSlice';

import { toast } from 'react-toastify';
import { RootState } from '@/redux/store';

import axios from 'axios'



interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

const Login: React.FC = () => {
  const [form, setForm] = useState<LoginPayload>({ email: '', password: '' });
    const dispatch = useDispatch();
      const email = useSelector((state: RootState) => state.user.email);
      console.log('emaiiiiiiii',email)

    const baseUrl = 'http://localhost:4000/api';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await axios.post(`${baseUrl}/login`, form);
      toast.success('Login successful');
      localStorage.setItem('token', result.data.token);
      dispatch(login(result.data))
      setForm({ email: '', password: '' })
    } catch (err) {
      toast.error('Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
