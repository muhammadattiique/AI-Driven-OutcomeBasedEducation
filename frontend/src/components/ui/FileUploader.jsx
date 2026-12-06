import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, X, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utils/helpers';

export function FileUploader({
  accept = '.pdf,.docx,.doc,.csv,.zip',
  label = 'Drop syllabus or evidence file here, or browse',
  helperText = 'Supports PDF, DOCX, CSV, or ZIP',
  onFileSelect,
  selectedFile,
  onClear,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    if (!files || !files.length) return;
    onFileSelect?.(files[0]);
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={cn(
          'group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200',
          dragging
            ? 'border-violet-500 bg-violet-50/80 dark:bg-violet-500/10 scale-[1.01] shadow-glow-violet'
            : 'border-slate-300/90 dark:border-[#2a3b60] hover:border-violet-400 dark:hover:border-violet-400/50 bg-gradient-to-b from-slate-50/80 to-white/50 dark:from-[#0d1729]/70 dark:to-[#0a1324]/50 hover:shadow-card'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-60"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="relative mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-500 text-white flex items-center justify-center mb-3 shadow-glow-violet ring-1 ring-white/30 transition-transform group-hover:-translate-y-0.5">
          <UploadCloud className="h-5 w-5" />
        </div>
        <p className="relative text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</p>
        <p className="relative mt-1 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
      </div>

      {selectedFile && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200/90 dark:border-emerald-500/30 bg-gradient-to-r from-emerald-50/80 to-teal-50/40 dark:from-emerald-500/12 dark:to-teal-500/5 px-4 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-500/20 shrink-0">
              <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                {selectedFile.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {Math.max(1, Math.round((selectedFile.size || 2048) / 1024))} KB · Ready to upload
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                aria-label="Remove selected file"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
