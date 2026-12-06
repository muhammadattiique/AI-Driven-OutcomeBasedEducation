import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldOff, ArrowLeft } from 'lucide-react';
import { AuthLayout } from '@/layouts/AuthLayout';
import { useAuth } from '@/context/AuthContext';
import { ROLE_HOME_ROUTES } from '@/constants';

export function AccessDeniedPage() {
  const { user } = useAuth();
  return (
    <AuthLayout
      title="Access Denied"
      subtitle="This workspace is restricted to a different role"
    >
      <div className="text-center space-y-4 py-4">
        <div className="h-12 w-12 rounded-2xl bg-red-50 dark:bg-red-500/15 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
          <ShieldOff className="h-6 w-6" />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Your account does not have permission to open this page. Return to your assigned
          workspace or sign in with an authorised account.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <Link to={user ? ROLE_HOME_ROUTES[user.role] : '/auth/login'} className="saas-btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Go to Workspace
          </Link>
          <Link to="/auth/login" className="saas-btn-secondary">
            Sign In
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
