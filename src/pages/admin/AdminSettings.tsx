import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { auth } from '../../firebase';
import { updatePassword, updateEmail } from 'firebase/auth';
import { KeyRound, Mail, Sparkles, CheckCircle, RefreshCw } from 'lucide-react';

export default function AdminSettings() {
  const [email, setEmail] = useState(auth.currentUser?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; content: string } | null>(null);

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    const user = auth.currentUser;
    if (!user) {
      setMsg({ type: 'error', content: 'No authenticated user found. Please re-login.' });
      setLoading(false);
      return;
    }

    try {
      // 1. Update Email if changed
      if (email !== user.email) {
        await updateEmail(user, email);
      }

      // 2. Update Password if specified
      if (newPassword) {
        if (newPassword !== confirmPassword) {
          setMsg({ type: 'error', content: 'New password and confirm password fields do not match.' });
          setLoading(false);
          return;
        }
        if (newPassword.length < 6) {
          setMsg({ type: 'error', content: 'Password should be at least 6 characters long.' });
          setLoading(false);
          return;
        }
        await updatePassword(user, newPassword);
      }

      setMsg({ type: 'success', content: 'Admin credential specifications updated successfully!' });
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      console.error('Error updating admin profile settings:', err);
      if (err.code === 'auth/requires-recent-login') {
        setMsg({ type: 'error', content: 'Security warning: This operation requires recent login authentication. Please sign out and sign in again before updating security keys.' });
      } else {
        setMsg({ type: 'error', content: err.message || 'An error occurred during account modification. Try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout title="System Settings">
      <div className="max-w-2xl bg-brand-ivory border border-brand-charcoal/5 p-6 md:p-8 shadow-sm space-y-8">
        <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-brand-gold border-b border-brand-charcoal/5 pb-4">
          <Sparkles size={12} />
          Modify Admin Credentials
        </div>

        <form onSubmit={handleUpdateSettings} className="space-y-8">
          
          {/* Status Alert Banner */}
          {msg && (
            <div className={`
              p-4 text-xs font-light tracking-wide text-center border
              ${msg.type === 'success' 
                ? 'text-brand-gold bg-brand-light-gold/15 border-brand-gold/25' 
                : 'text-red-400 bg-red-950/20 border-red-900/30'}
            `}>
              {msg.type === 'success' && <CheckCircle size={14} className="inline mr-2 align-middle text-brand-gold" />}
              {msg.content}
            </div>
          )}

          {/* Email Settings */}
          <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
            <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
              Admin Login Email
            </label>
            <div className="flex items-center gap-3">
              <Mail size={12} className="text-brand-gold/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@photographyworlds.com"
                className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>
          </div>

          <div className="w-12 h-[1px] bg-brand-gold/15" />

          {/* Title description for password */}
          <div className="space-y-1">
            <h4 className="font-serif text-sm uppercase text-brand-charcoal font-medium flex items-center gap-2">
              <KeyRound size={13} className="text-brand-gold" />
              Change Credentials Password
            </h4>
            <p className="text-[10px] text-brand-charcoal/50 font-light">
              Leave these fields blank if you only want to change your administrator email.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* New Password */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                New Secure Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>

            {/* Confirm New Password */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Confirm Secure Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-brand-charcoal hover:bg-brand-dark-gray disabled:bg-brand-charcoal/40 text-brand-ivory text-xs uppercase tracking-[0.25em] px-8 py-4 font-medium transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2.5 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <RefreshCw size={12} className="animate-spin text-brand-gold" />
                Saving Security Settings...
              </>
            ) : (
              'Save Credentials Specifications'
            )}
          </button>

        </form>
      </div>
    </AdminLayout>
  );
}
