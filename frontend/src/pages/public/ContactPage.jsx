import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Send, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { UNIVERSITY_NAME } from '@/constants';
import { validateEmail } from '@/utils/helpers';
import { Reveal } from '@/components/visuals/Reveal';

export function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', role: 'Faculty / HOD', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !validateEmail(form.email) || !form.message.trim()) {
      toast.error('Validation Error', 'Please enter a valid name, email address, and message.');
      return;
    }
    setSubmitted(true);
    toast.success('Inquiry Recorded', 'Your message has been captured in this workspace.');
  };

  const contactDetails = [
    {
      icon: MapPin,
      label: 'Campus',
      value: `University Institute of Information Technology (UIIT), ${UNIVERSITY_NAME}`,
      accent: 'from-violet-500 to-indigo-600',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'obe-intelligence@uaar.edu.pk',
      accent: 'from-cyan-500 to-sky-600',
    },
    {
      icon: Clock,
      label: 'Response',
      value: 'Our team replies within one working day.',
      accent: 'from-emerald-500 to-teal-600',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-50" />
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl animate-aurora" />
        <div className="absolute bottom-0 -left-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <Reveal className="md:col-span-2 space-y-6">
            <div>
              <span className="eyebrow">
                <Mail className="h-3.5 w-3.5" />
                Get in Touch
              </span>
              <h1 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Contact <span className="text-gradient-brand">Us</span>
              </h1>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Questions about OBE Intelligence or backend integration? Send the project team a note and
                we will route it to the right person.
              </p>
            </div>

            <div className="space-y-3">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div
                    key={detail.label}
                    className="flex items-start gap-3 rounded-2xl border border-white/70 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-4 backdrop-blur-md shadow-soft"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${detail.accent} text-white shadow-md ring-1 ring-white/20`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{detail.label}</p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{detail.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Your message is handled confidentially by the department office.</span>
            </div>

            <div className="rounded-2xl border border-violet-200/60 dark:border-violet-400/20 bg-gradient-to-br from-violet-50/80 to-cyan-50/40 dark:from-violet-500/10 dark:to-cyan-500/[0.05] p-4">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">Prefer the portal?</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Sign in to your role workspace to continue.</p>
              <Link to="/auth/login" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:gap-2.5 transition-all">
                Launch the platform
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-3">
            <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-violet-500/50 via-cyan-400/30 to-emerald-400/50 shadow-elevated">
              <div className="saas-card p-6 sm:p-8 h-full">
                {submitted ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-glow-emerald">
                      <CheckCircle2 className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Message Received</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                      Thank you, {form.name}. The backend mail endpoint will take over delivery once it is connected.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({ name: '', email: '', role: 'Faculty / HOD', message: '' });
                        setSubmitted(false);
                      }}
                      className="saas-btn-secondary mt-2"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Dr. Ayesha Siddiqa"
                        className="saas-input"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@uaar.edu.pk"
                          className="saas-input"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Inquiry Role
                        </label>
                        <select
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="saas-select"
                        >
                          <option>Faculty / HOD</option>
                          <option>QEC / Accreditation Officer</option>
                          <option>Student</option>
                          <option>Technical Reviewer</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="How can we assist?"
                        className="saas-input"
                      />
                    </div>
                    <button type="submit" className="saas-btn-primary w-full py-3">
                      <Send className="h-4 w-4" />
                      Submit Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
