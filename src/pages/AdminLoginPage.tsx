import { FormEvent, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import type { AdminUser, PageRoute } from '../types/complaint';

interface AdminLoginPageProps {
  onLogin: (user: AdminUser) => void;
  onNavigate: (page: PageRoute) => void;
}

const DEMO_EMAIL = 'admin@campus.edu';
const DEMO_PASS = 'admin123';

export function AdminLoginPage({ onLogin, onNavigate }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    if (normalizedEmail === DEMO_EMAIL && password === DEMO_PASS) {
      setError('');
      onLogin({
        name: 'Dr. Kavita Rao',
        email: DEMO_EMAIL,
        role: 'Grievance Administrator',
        loggedInAt: new Date().toISOString(),
      });
      return;
    }

    setError(
      'Invalid credentials. Use the demo administrator email and password shown below.'
    );
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASS);
    setError('');
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-9">
        <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-5">
          <ShieldCheck className="w-6 h-6" aria-hidden="true" />
        </div>

        <h1 className="font-display text-2xl font-bold text-slate-900">
          Admin Portal Login
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Sign in to manage student complaints, update statuses, and publish official
          responses.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@campus.edu"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            Sign In to Dashboard
          </button>
        </form>

        {/* Demo Account Box */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs">
            <p className="font-semibold text-slate-800 mb-2">
              Demo Administrator Credentials
            </p>
            <div className="space-y-1 text-slate-600 font-mono">
              <p>Email: {DEMO_EMAIL}</p>
              <p>Password: {DEMO_PASS}</p>
            </div>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="mt-3 inline-flex items-center gap-1 text-blue-700 font-sans font-medium hover:underline cursor-pointer"
            >
              Fill demo credentials
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-500 text-center">
            For production, connect this form to Firebase Authentication.
          </p>
        </div>
      </div>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-sm text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
        >
          Back to Student Portal
        </button>
      </div>
    </div>
  );
}
