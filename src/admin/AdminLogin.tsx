import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Crosshair, ArrowLeft, ShieldAlert } from 'lucide-react';
import { loginAdmin, setAuthToken } from '../lib/api';

interface AdminLoginProps {
  onSuccess: (user: { username: string; fullName: string; role: string }) => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBackToSite }) => {
  const [username, setUsername] = useState('commander');
  const [password, setPassword] = useState('vanguard2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await loginAdmin(username, password);
      setAuthToken(res.token);
      onSuccess(res.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal terhubung ke backend Go Fiber (pastikan server :8090 berjalan).'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-zinc-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-tactical-grid opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-scanlines opacity-25 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-[#0E1117] border border-amber-500/40 p-7 sm:p-8 clip-tactical shadow-[0_0_50px_rgba(0,0,0,0.85)]"
      >
        <button
          onClick={onBackToSite}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-amber-400 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          KEMBALI KE PORTOFOLIO
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 flex items-center justify-center bg-amber-500/10 border border-amber-500/40 clip-tactical-sm">
            <Crosshair className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-amber-400">
              COMMAND TERMINAL // JWT AUTH
            </div>
            <h1 className="font-display font-bold text-2xl text-white tracking-wide">
              VANGUARD ADMIN OPS
            </h1>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/40 text-red-300 text-xs font-mono flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
              USERNAME COMMANDER
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
              PASSWORD AKSES
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-display font-bold text-base tracking-[0.16em] clip-tactical-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'MEMVERIFIKASI...' : 'MASUK COMMAND CENTER'}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-zinc-800 font-mono text-[11px] text-zinc-500 space-y-1">
          <div>Default Dev Account (.env):</div>
          <div className="text-zinc-300">
            user: <span className="text-amber-400">commander</span> // pass:{' '}
            <span className="text-amber-400">vanguard2026</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
