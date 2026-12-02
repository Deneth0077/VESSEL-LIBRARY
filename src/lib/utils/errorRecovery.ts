export function isChunkLoadError(error: Error | null | undefined): boolean {
  if (!error) return false;
  const msg = `${error.name || ''} ${error.message || ''}`;
  return (
    error.name === 'ChunkLoadError' ||
    msg.includes('Loading chunk') ||
    msg.includes('Loading CSS chunk') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed')
  );
}

export async function clearAppCachesAndReload(): Promise<void> {
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister()));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
  } catch {
    // Ignore cleanup errors and proceed with reload
  }
  window.location.reload();
}

export function tryAutoRecoverChunkError(error: Error | null | undefined): boolean {
  if (!isChunkLoadError(error)) return false;
  try {
    const key = 'vessel_lib_chunk_reload';
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {
    return false;
  }
  void clearAppCachesAndReload();
  return true;
}

