import { describe, expect, it, vi } from "vitest";
import {
  createSessionGuardedFetch,
  isEndedSessionResponse,
  SESSION_ENDED_KEY,
  SESSION_ENDED_MESSAGE,
  takeSessionEndedMessage,
} from "./session-guard";

const BASE = "https://project.example.supabase.co";

describe("isEndedSessionResponse", () => {
  it("treats a 401 from the data API as an ended session", () => {
    expect(isEndedSessionResponse(`${BASE}/rest/v1/tickets?select=id`, 401, BASE)).toBe(true);
  });

  it("does not treat a data API 403 or 200 as an ended session", () => {
    expect(isEndedSessionResponse(`${BASE}/rest/v1/tickets`, 403, BASE)).toBe(false);
    expect(isEndedSessionResponse(`${BASE}/rest/v1/tickets`, 200, BASE)).toBe(false);
  });

  it("treats a 401 or 403 from the user lookup as an ended session", () => {
    expect(isEndedSessionResponse(`${BASE}/auth/v1/user`, 403, BASE)).toBe(true);
    expect(isEndedSessionResponse(`${BASE}/auth/v1/user`, 401, BASE)).toBe(true);
  });

  it("never ends the session on the password exchange, the broker, or other hosts", () => {
    expect(isEndedSessionResponse(`${BASE}/auth/v1/token?grant_type=password`, 401, BASE)).toBe(false);
    expect(isEndedSessionResponse(`${BASE}/functions/v1/login-broker`, 401, BASE)).toBe(false);
    expect(isEndedSessionResponse("https://example.com/rest/v1/tickets", 401, BASE)).toBe(false);
  });
});

describe("createSessionGuardedFetch", () => {
  it("returns the response unchanged and reports an ended session", async () => {
    const response = new Response("{}", { status: 401 });
    const baseFetch = vi.fn(async () => response) as unknown as typeof fetch;
    const onEnded = vi.fn();
    const guarded = createSessionGuardedFetch(baseFetch, BASE, onEnded);

    const result = await guarded(`${BASE}/rest/v1/assets?select=id`, { method: "GET" });

    expect(result).toBe(response);
    expect(onEnded).toHaveBeenCalledTimes(1);
  });

  it("does not report a normal response", async () => {
    const baseFetch = vi.fn(async () => new Response("[]", { status: 200 })) as unknown as typeof fetch;
    const onEnded = vi.fn();
    const guarded = createSessionGuardedFetch(baseFetch, BASE, onEnded);

    await guarded(new URL(`${BASE}/rest/v1/tickets`));
    await guarded(new Request(`${BASE}/rest/v1/tickets`));

    expect(onEnded).not.toHaveBeenCalled();
  });

  it("reads the URL from a Request object", async () => {
    const baseFetch = vi.fn(async () => new Response("", { status: 401 })) as unknown as typeof fetch;
    const onEnded = vi.fn();
    const guarded = createSessionGuardedFetch(baseFetch, BASE, onEnded);

    await guarded(new Request(`${BASE}/rest/v1/profiles`));

    expect(onEnded).toHaveBeenCalledTimes(1);
  });
});

describe("takeSessionEndedMessage", () => {
  function memoryStorage(): Storage {
    const data = new Map<string, string>();
    return {
      getItem: (k: string) => (data.has(k) ? data.get(k)! : null),
      setItem: (k: string, v: string) => void data.set(k, v),
      removeItem: (k: string) => void data.delete(k),
      clear: () => data.clear(),
      key: () => null,
      get length() { return data.size; },
    } as Storage;
  }

  it("returns the message once and then clears it", () => {
    const storage = memoryStorage();
    storage.setItem(SESSION_ENDED_KEY, "1");

    expect(takeSessionEndedMessage(storage)).toBe(SESSION_ENDED_MESSAGE);
    expect(takeSessionEndedMessage(storage)).toBeNull();
  });

  it("returns nothing when no session ended", () => {
    expect(takeSessionEndedMessage(memoryStorage())).toBeNull();
    expect(takeSessionEndedMessage(undefined)).toBeNull();
  });
});
