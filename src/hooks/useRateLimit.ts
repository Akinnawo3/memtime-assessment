import { useState, useCallback } from "react";

interface RateLimitState {
  count: number;
  lastRequest: number;
}

export function useRateLimit(limit: number = 15, windowMs: number = 60000) {
  const [state, setState] = useState<RateLimitState>({
    count: 0,
    lastRequest: Date.now(),
  });

  const canMakeRequest = useCallback(() => {
    const now = Date.now();
    const timeSinceLastWindow = now - state.lastRequest;

    if (timeSinceLastWindow > windowMs) {
      setState({ count: 1, lastRequest: now });
      return true;
    }

    if (state.count < limit) {
      setState((prev) => ({ ...prev, count: prev.count + 1 }));
      return true;
    }

    return false;
  }, [state, limit, windowMs]);

  const getRemainingRequests = useCallback(() => {
    const now = Date.now();
    const timeSinceLastWindow = now - state.lastRequest;

    if (timeSinceLastWindow > windowMs) {
      return limit;
    }

    return Math.max(0, limit - state.count);
  }, [state, limit, windowMs]);

  return {
    canMakeRequest,
    getRemainingRequests,
    count: state.count,
  };
}
