import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ShieldOff, ServerCrash, Compass } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROLE_HOME_ROUTES } from '@/constants';
import { BrandLogo } from '@/components/common/BrandLogo';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { LazyScene3D } from '@/components/visuals/LazyScene3D';

const loadMiniOrbitScene = () => import('@/components/visuals/MiniOrbitScene');

export function ErrorStatusPage({
  code = '404',
  title = 'Page Not Found',
  message = 'The requested route does not exist or may have moved inside OBE Intelligence.',
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const home = user ? ROLE_HOME_ROUTES[user.role] : '/';

  const Icon = code === '403' ? ShieldOff : code === '500' ? ServerCrash : AlertTriangle;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] dark:bg-[#0B1222] p-6">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <BrandLogo to="/" />
        <ThemeSwitcher />
      </div>

      <div className="my-auto flex items-center justify-center py-10">
        <div className="saas-card max-w-lg w-full p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto h-[160px] w-[200px]">
            <LazyScene3D
              load={loadMiniOrbitScene}
              className="h-full w-full"
              fallback={
                <div className="mx-auto flex h-full w-full items-center justify-center">
                  <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
              }
            />
          </div>

          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
              HTTP {code}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{message}</p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => navigate(-1)} className="saas-btn-secondary">
              Go Back
            </button>
            <Link to={home} className="saas-btn-primary">
              <ArrowLeft className="h-4 w-4" /> Return to Workspace
            </Link>
            <Link to="/help" className="saas-btn-secondary">
              <Compass className="h-4 w-4" /> Help Guide
            </Link>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        OBE Intelligence • PMAS-Arid Agriculture University, Rawalpindi
      </p>
    </div>
  );
}
