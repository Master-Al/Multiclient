'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Github, Mail, Lock } from 'lucide-react';
import { Button } from '../../src/components/ui/button';
import { useAuth } from '../../src/lib/auth';

const getTenantSlug = () => {
  if (typeof window === 'undefined') {
    return '';
  }
  const host = window.location.host.split(':')[0];
  if (host.includes('.') && !host.startsWith('platform.')) {
    return host.split('.')[0];
  }
  const parts = window.location.pathname.split('/').filter(Boolean);
  if (parts.length > 0 && parts[0] !== 'platform' && parts[0] !== 'auth') {
    return parts[0];
  }
  return '';
};

export default function AuthPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const tenantSlug = useMemo(() => getTenantSlug(), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password, tenantSlug || undefined);
      router.push(tenantSlug ? `/${tenantSlug}` : '/platform');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1220] px-6 py-12 text-white">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-500/90 shadow-soft">
          <Briefcase className="h-9 w-9 text-white" />
        </div>
        <h1 className="mt-8 font-display text-4xl font-semibold">Welcome to SaaSPro</h1>
        <p className="mt-2 text-base text-slate-300">Sign in to access your workspace</p>

        <div className="mt-10 w-full rounded-3xl border border-slate-700/60 bg-slate-900/60 p-8 shadow-soft backdrop-blur">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm text-slate-200">Email Address</label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3">
                <Mail className="h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-200">Password</label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3">
                <Lock className="h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-300">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-500"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <button type="button" className="text-blue-400 hover:text-blue-300">
                Forgot password?
              </button>
            </div>

            {error && <p className="text-sm text-red-300">{error}</p>}

            <Button type="submit" className="h-12 w-full rounded-xl text-base">
              Sign In
            </Button>
          </form>

          <div className="mt-8 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-slate-700/70" />
            Or continue with
            <span className="h-px flex-1 bg-slate-700/70" />
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <button
              type="button"
              className="flex items-center justify-center gap-3 rounded-xl border border-blue-500/60 px-4 py-3 text-sm text-blue-200 transition hover:border-blue-400 hover:text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-blue-600 font-semibold">
                G
              </span>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-3 rounded-xl border border-blue-500/60 px-4 py-3 text-sm text-blue-200 transition hover:border-blue-400 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Don&apos;t have an account?{' '}
            <button type="button" className="text-blue-400 hover:text-blue-300">
              Sign up for free
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
