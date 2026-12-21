// Detects a login session that Supabase no longer accepts.
//
// When the browser keeps a token for a session the server has ended (signed out
// elsewhere, reset, or role changed), every data request comes back 401 and the
// pages silently show zero. This wrapper reports those responses so the app can
// end the local session and send the user to the sign-in page with a message.

export const SESSION_ENDED_KEY = 'itsmart.session-ended';
export const SESSION_ENDED_MESSAGE = 'Your session has ended. Please sign in again.';

export function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

// A 401 from the data API means the token was rejected. A 401/403 from the
// Auth user lookup means the session itself is gone. Other responses, including
// the sign-in exchange at /auth/v1/token, never end the session here.
export function isEndedSessionResponse(url: string, status: number, supabaseUrl: string): boolean {
  const base = supabaseUrl.replace(/\/+$/, '');
  if (!url.startsWith(`${base}/`)) return false;
  if (url.startsWith(`${base}/rest/v1/`)) return status === 401;
  if (url.startsWith(`${base}/auth/v1/user`)) return status === 401 || status === 403;
  return false;
}

export function createSessionGuardedFetch(
  baseFetch: typeof fetch,
  supabaseUrl: string,
  onEnded: () => void,
): typeof fetch {
  return async (input, init) => {
    const response = await baseFetch(input, init);
    if (isEndedSessionResponse(requestUrl(input), response.status, supabaseUrl)) {
      onEnded();
    }
    return response;
  };
}

// Takes the one-time message left by an ended session, so the sign-in page shows it once.
export function takeSessionEndedMessage(storage: Storage | undefined = typeof sessionStorage !== 'undefined' ? sessionStorage : undefined): string | null {
  if (!storage) return null;
  try {
    if (storage.getItem(SESSION_ENDED_KEY) === null) return null;
    storage.removeItem(SESSION_ENDED_KEY);
    return SESSION_ENDED_MESSAGE;
  } catch {
    return null;
  }
}
