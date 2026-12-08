'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
  }, []);

  useEffect(() => {
    if (!isLoading) return;

    if (!isAuthenticated && pathname === '/dashboard') {
      router.replace('/login');
    }
    else if (isAuthenticated && pathname === '/login') {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, pathname, router, isLoading]);

  if (!isLoading) return null;

  if (!isAuthenticated && pathname === '/dashboard') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bgMain">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (isAuthenticated && pathname === '/login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bgMain">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}