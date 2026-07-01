import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful login and redirect to CRM dashboard
    navigate('/dashboard/crm');
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden px-4">
      {/* Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md glass border border-card-border p-8 rounded-[32px] shadow-2xl relative z-10 text-left">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4 group justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-text-main via-secondary to-accent bg-clip-text text-transparent">
              Aether
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-text-main">Welcome Back</h2>
          <p className="text-text-muted text-xs mt-1">Access your CRM, Billing & AI Chatbot Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5">Work Email</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                placeholder="name@company.com"
              />
              <Mail className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold text-text-muted">Password</label>
              <a href="#" className="text-[10px] text-secondary hover:underline font-semibold">Forgot Password?</a>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 pr-10 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                placeholder="••••••••"
              />
              <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-secondary text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 mt-2"
          >
            <span>Sign In</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </form>

        <div className="border-t border-card-border/50 mt-6 pt-6 text-center text-xs text-text-muted">
          <span>Don't have an account? </span>
          <Link to="/register" className="text-secondary hover:underline font-semibold">Sign Up Free</Link>
        </div>
      </div>
    </div>
  );
}
