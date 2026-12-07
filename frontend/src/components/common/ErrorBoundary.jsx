import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('UI error boundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070E1B] px-6">
          <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-[#22365C] bg-white dark:bg-[#0F1A30] p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">Something went wrong</p>
            <h1 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">The page could not be displayed</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              An unexpected UI error occurred. Refresh the page. If the issue continues, share the console error.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
