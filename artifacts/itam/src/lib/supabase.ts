import { createClient } from '@supabase/supabase-js';
import { createSessionGuardedFetch } from './session-guard';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase environment variables. Check your .env file.');
}

// Set by the auth provider. Called when Supabase rejects the signed-in session.
let sessionEndedHandler: (() => void) | null = null;
export function setSessionEndedHandler(handler: (() => void) | null) {
  sessionEndedHandler = handler;
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  global: {
    fetch: createSessionGuardedFetch(
      (input, init) => fetch(input, init),
      SUPABASE_URL,
      () => sessionEndedHandler?.(),
    ),
  },
});
