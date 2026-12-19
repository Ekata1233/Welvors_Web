"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { AUTH_EVENT, getAuthUser, getUserDetails, isAuthenticated } from "@/features/login/services/login.service";
import { getPreferredPricing, type EventPricing } from "./preferredPricing";

const GenderContext = createContext<string | null>(null);

function subscribe(update: () => void) {
  window.addEventListener(AUTH_EVENT, update);
  return () => window.removeEventListener(AUTH_EVENT, update);
}

function readGender() {
  return isAuthenticated() ? getAuthUser()?.gender ?? null : null;
}

export function EventPricingProvider({ children }: { children: ReactNode }) {
  const gender = useSyncExternalStore(subscribe, readGender, () => null);

  useEffect(() => {
    // OTP verification handles subsequent logins. Restore an existing session once.
    if (isAuthenticated()) {
      void getUserDetails().catch(() => {
        // Keep cached pricing when the profile service is unavailable.
      });
    }
  }, []);

  return <GenderContext.Provider value={gender}>{children}</GenderContext.Provider>;
}

export function useEventPricing(event: EventPricing) {
  return getPreferredPricing(event, useContext(GenderContext));
}
