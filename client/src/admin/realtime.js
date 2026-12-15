import { createRealtimeClient } from '@neon/realtime/client';

const url = import.meta.env.NEON_REALTIME_URL;

// The secret is never exposed; only the URL reaches the browser.
export const realtimeClient = url
  ? createRealtimeClient({
      url,
      logLevel: import.meta.env.DEV ? 'warn' : 'error',
    })
  : null;
