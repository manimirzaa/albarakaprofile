import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Incorrect credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-transparent min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-gray-200/60 shadow-2xl relative">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center border border-gray-200/60 mx-auto mb-4">
            <span className="font-heading font-black text-white text-lg">AB</span>
          </div>
          <h2 className="font-heading font-black text-neutral-dark uppercase text-2xl tracking-wide leading-none">
            Corporate Login
          </h2>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">
            Al-Baraka Associates Portal
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 bg-accent/20 border border-accent/30 text-accent text-xs rounded-lg flex items-center gap-2.5">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email */}
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@albaraka.com"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
              Secret Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200/80 shadow-sm rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-accent hover:bg-accent-light disabled:bg-accent/40 text-neutral-dark font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-accent/25 transition-all cursor-pointer mt-2"
          >
            {submitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-[10px] text-gray-600 uppercase tracking-widest mt-8">
          Authorized Admin Access Only
        </div>
      </div>
    </div>
  );
};

export default Login;
