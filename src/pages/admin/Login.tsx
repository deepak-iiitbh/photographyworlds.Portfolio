import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { Sparkles, ArrowRight, Eye, EyeOff, Lock } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If already logged in, redirect to dashboard automatically
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/admin/dashboard');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      console.error('Authentication failed:', err);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Invalid email or password credentials. Please verify your credentials.');
      } else {
        setError('An unexpected authentication error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0e0d] flex items-center justify-center p-6 antialiased relative overflow-hidden selection:bg-brand-light-gold selection:text-brand-charcoal">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-gold/[0.04] blur-[120px] rounded-full pointer-events-none" />
      
      {/* Glossy card with round corners and deep shadow */}
      <div className="w-full max-w-md bg-brand-charcoal/90 backdrop-blur-xl p-8 md:p-10 border border-white/10 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.65)] relative overflow-hidden">
        {/* Subtle decorative gold line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-gold/10 via-brand-gold/60 to-brand-gold/10" />

        <div className="space-y-8">
          {/* Logo & Header */}
          <div className="text-center space-y-4">
            {/* Centered Lock Badge */}
            <div className="flex justify-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-brand-gold/20 text-brand-gold/80 bg-brand-gold/5 shadow-inner">
                <Lock size={13} className="stroke-[1.5]" />
              </div>
            </div>
            
            <div className="text-brand-gold/80 text-[10px] tracking-[0.4em] pr-[0.4em] uppercase font-mono text-center">
              Secure Console Access
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-brand-ivory uppercase tracking-[0.2em] pr-[0.2em] font-light text-center leading-tight">
              Photography<span className="text-brand-gold font-normal">Worlds</span>
            </h1>
            <p className="text-brand-beige/50 text-[10px] sm:text-xs tracking-[0.1em] uppercase font-light">
              Admin & Portfolio Concierge Dashboard
            </p>
          </div>

          <div className="w-12 h-[1px] bg-brand-gold/25 mx-auto" />

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="text-red-400 bg-red-950/20 border border-red-900/30 rounded-lg p-4 text-xs font-light tracking-wide text-center">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-ivory/40 block ml-1">
                Admin Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@photographyworlds.com"
                className="w-full bg-white/5 border border-white/10 focus:border-brand-gold/80 focus:ring-1 focus:ring-brand-gold/20 rounded-lg text-xs tracking-wider placeholder:text-brand-ivory/20 text-brand-ivory focus:outline-none px-4 py-3.5 transition-all duration-300"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-ivory/40 block ml-1">
                Security Password
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white/5 border border-white/10 focus:border-brand-gold/80 focus:ring-1 focus:ring-brand-gold/20 rounded-lg text-xs tracking-wider placeholder:text-brand-ivory/20 text-brand-ivory focus:outline-none pl-4 pr-12 py-3.5 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-brand-ivory/45 hover:text-brand-gold transition-colors duration-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-gold hover:bg-brand-gold-hover disabled:bg-brand-gold/40 text-brand-charcoal text-xs uppercase tracking-[0.3em] py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2.5 group cursor-pointer shadow-lg disabled:cursor-not-allowed"
            >
              {loading ? 'Authenticating...' : 'Access Dashboard'}
              {!loading && <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          {/* Secure indicator footer */}
          <div className="pt-2 text-center text-[9px] tracking-[0.2em] text-brand-ivory/25 uppercase font-mono">
            SSL Secure End-to-End Encryption
          </div>
        </div>
      </div>
    </div>
  );
}
