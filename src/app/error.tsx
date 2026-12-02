'use client';

import React, { useEffect } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { clearAppCachesAndReload, tryAutoRecoverChunkError } from '@/lib/utils/errorRecovery';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error caught by boundary:', error);
    tryAutoRecoverChunkError(error);
  }, [error]);

  return (
    <div className="min-h-[65vh] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold text-navy-900">Something went wrong</h2>
          <p className="text-xs text-slate-500 font-medium">
            A temporary display error occurred. Reloading usually resolves this immediately.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-bold text-xs transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <button
            onClick={() => void clearAppCachesAndReload()}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-900 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Clear Cache &amp; Reload</span>
          </button>
        </div>
      </div>
    </div>
  );
}

