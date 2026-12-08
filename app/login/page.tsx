'use client';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { login } from '../store/slices/authSlice';
import { Hospital } from 'lucide-react';
import { X } from 'lucide-react';
import AuthGuard from '../components/shared/AuthGuard';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Check status cred for login
    if (email === 'admin@asgarali.com' && password === '123456') {
      dispatch(login({ email }));
      router.push('/dashboard');
    } else {
      setToast({
        show: true,
        message: 'Invalid credentials! Please use the static credentials shown below.'
      });
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex items-center justify-center bg-[#DDD] p-4">
        {toast?.show && (
          <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-5 duration-300 z-50">
            <span className="text-sm font-medium">{toast?.message}</span>
            <button onClick={() => setToast({ show: false, message: '' })} className="hover:bg-red-600 p-1 rounded-md transition">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="w-full max-w-md bg-[#1e293a] rounded-2xl p-8 shadow-xl border border-slate-700">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-600 p-3 rounded-xl mb-4">
              <Hospital className="text-white w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-white">Asgar Ali Hospital</h1>
            <p className="text-xl font-bold text-slate-300">Patient Tracker</p>
            <p className="text-slate-400 text-sm mt-1">Sign in to Admin Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin@asgarali.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition">
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            <p>Static Credentials:</p>
            <p className="text-slate-300">Email: admin@asgarali.com | Pass: 123456</p>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}