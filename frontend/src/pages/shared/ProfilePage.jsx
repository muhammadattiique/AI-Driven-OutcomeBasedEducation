import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Save,
  UserCheck,
  Mail,
  Phone,
  Building2,
  Palette,
  GraduationCap,
  BadgeCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ROLES, ROLE_LABELS } from '@/constants';
import { getInitials } from '@/utils/helpers';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    department: user?.department || '',
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Validation Error', 'Full name cannot be empty.');
      return;
    }
    updateProfile(form);
    toast.success('Profile Updated', 'Your profile details were saved.');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title="My Account Profile"
        subtitle="Manage your personal information, institutional affiliation, and security status"
        breadcrumbs={[{ label: 'Profile' }]}
        actions={
          <Link to="/settings/appearance" className="saas-btn-secondary">
            <Palette className="h-4 w-4" /> Preferences
          </Link>
        }
      />

      {/* Hero Profile Banner */}
      <div className="saas-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute left-1/3 -bottom-8 h-28 w-28 rounded-full bg-fuchsia-300/20 blur-2xl" />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white text-2xl font-bold flex items-center justify-center ring-4 ring-white dark:ring-[#111C33] shadow-elevated shrink-0">
                {getInitials(user?.name)}
              </div>
              <div className="space-y-1 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h2>
                  <StatusBadge label={ROLE_LABELS[user?.role] || 'User'} variant="indigo" showIcon={false} />
                  <StatusBadge label="Active Session" variant="info" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {user?.program || user?.designation} · {user?.university}
                </p>
              </div>
            </div>

            <Link to="/settings/appearance" className="saas-btn-secondary py-2 text-xs self-start sm:self-auto">
              <Palette className="h-4 w-4 text-violet-500" />
              Preferences
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Academic / Institutional Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="saas-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-violet-500" /> Institutional Record
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#1E2E4E]">
                <span className="text-slate-500 dark:text-slate-400">Identifier</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">
                  {user?.regNo || user?.employeeId || 'ID'}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#1E2E4E]">
                <span className="text-slate-500 dark:text-slate-400">Institutional Email</span>
                <span className="font-medium text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                  {user?.email}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#1E2E4E]">
                <span className="text-slate-500 dark:text-slate-400">
                  {user?.role === ROLES.STUDENT ? 'Current Semester' : 'Designation'}
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {user?.semester || user?.designation}
                </span>
              </div>
              {user?.cgpa && (
                <div className="flex items-center justify-between py-2">
                  <span className="text-slate-500 dark:text-slate-400">CGPA</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{user.cgpa}</span>
                </div>
              )}
            </div>
          </div>

          <div className="saas-card p-5 flex items-start gap-3 bg-gradient-to-br from-violet-50/80 to-cyan-50/60 dark:from-violet-500/10 dark:to-cyan-500/5 border-violet-200/70 dark:border-violet-500/20">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <BadgeCheck className="h-4 w-4" />
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <p className="font-semibold text-slate-900 dark:text-white">Profile Sync</p>
              <p>
                Edits saved here update your profile details. When connected to the backend, changes can be persisted to the institutional directory.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Edit Form */}
        <form onSubmit={handleSave} className="lg:col-span-7 saas-card p-6 space-y-5">
          <div className="border-b border-slate-100 dark:border-[#1E2E4E] pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-violet-500" /> Edit Personal Details
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Update display name, contact number, and department information.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                className="saas-input"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                <Phone className="inline h-3 w-3 mr-1 text-slate-400" />
                Phone Number
              </label>
              <input
                className="saas-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              <Mail className="inline h-3 w-3 mr-1 text-slate-400" />
              Institutional Email (Managed by University)
            </label>
            <input className="saas-input opacity-70 cursor-not-allowed" disabled value={user?.email || ''} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              <Building2 className="inline h-3 w-3 mr-1 text-slate-400" />
              Department / Institute
            </label>
            <input
              className="saas-input"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-[#1E2E4E]">
            <button type="submit" className="saas-btn-primary">
              <Save className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
