'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { Hospital, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import AuthGuard from '../components/shared/AuthGuard';
import ThemeSwitcher from '../components/shared/ThemeSwitcher';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <AuthGuard>
      <div className="flex h-screen bg-bgMain text-textMain overflow-hidden">
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
        <aside className={`w-64 bg-[#0f172a] text-white flex-shrink-0 flex flex-col fixed md:relative h-full z-50 transition-transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
          <div className="p-4 flex items-center justify-between md:justify-start gap-2 border-b border-slate-700">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg"><Hospital className="w-5 h-5" /></div>
              <span className="font-bold text-lg">Patients Tracker</span>
            </div>
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}><X /></button>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 bg-blue-600 rounded-lg text-white">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </Link>
          </nav>
          <div className="p-4 border-t border-slate-700">
            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-slate-800 rounded-lg w-full transition">
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="bg-bgCard border-b border-borderColor h-16 flex items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}><Menu /></button>
              <h1 className="font-semibold text-lg hidden sm:block">Admin Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <ThemeSwitcher />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">A</div>
                <div className="hidden sm:block text-sm">
                  <p className="font-medium leading-none">Admin</p>
                  <p className="text-textMuted text-xs">admin@asgarali.com</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-4 sm:p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}