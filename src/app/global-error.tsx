'use client';

import React, { useEffect } from 'react';
import { clearAppCachesAndReload, tryAutoRecoverChunkError } from '@/lib/utils/errorRecovery';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global application error:', error);
    tryAutoRecoverChunkError(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-900">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-6 text-center space-y-4">
          <h2 className="text-lg font-bold text-slate-900">VESSEL LIBRARY</h2>
          <p className="text-sm text-slate-600">
            The application encountered an unexpected error or updated in the background.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
            <button
              onClick={() => reset()}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-xs cursor-pointer"
            >
              Try Again
            </button>
            <button
              onClick={() => void clearAppCachesAndReload()}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer"
            >
              Clear Cache &amp; Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}

