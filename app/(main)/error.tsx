/**
 * @file error.tsx
 * @purpose Error boundary for main authenticated section
 * @usedBy Next.js app router (main group error)
 * @deps None
 * @exports MainError (default)
 * @sideEffects None
 */

'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[Error Boundary]', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 p-4">
      <div className="flex flex-col items-center gap-4 max-w-md text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-base border-2 border-border bg-red-100 dark:bg-red-950 shadow-shadow">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold">Terjadi Kesalahan</h2>
        <p className="text-muted-foreground text-sm">
          Maaf, terjadi kesalahan saat memuat halaman ini.
        </p>
        {error?.digest && (
          <code className="text-xs text-muted-foreground bg-secondary-background px-3 py-1 rounded-base border-2 border-border">
            Kode: {error.digest}
          </code>
        )}
        <div className="flex gap-3 mt-2">
          <Button onClick={reset}>Coba Lagi</Button>
          <Button variant="neutral" onClick={() => window.location.href = '/dashboard'}>
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </div>
  );
}
