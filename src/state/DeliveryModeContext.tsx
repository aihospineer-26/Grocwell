import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import { useUserProfile } from './UserProfileContext';

type DeliveryModeContextValue = {
  isDeliveryMode: boolean;
  canAccessDeliveryMode: boolean;
  toggleDeliveryMode: () => void;
};

const DeliveryModeContext = createContext<DeliveryModeContextValue | null>(null);

export function DeliveryModeProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useUserProfile();
  const { session } = useAuth();
  const [isDeliveryMode, setIsDeliveryMode] = useState(false);

  /* Role rides on the session, so preview mode has none — open the rider view
     on the dev server only. A real session is always role-gated. */
  const isDevPreview = __DEV__ && !session;
  const canAccessDeliveryMode =
    isDevPreview || profile.role === 'delivery' || profile.role === 'admin';

  /* Riders land straight in the rider view instead of having to find the
     header toggle. Keyed by user id so it routes once per sign-in and does
     not fight a rider who deliberately switched to customer mode.
     Admins land customer-side; they work out of the web dashboard. */
  const routedForUser = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    const userId = session?.user?.id ?? null;
    if (routedForUser.current === userId) return;
    routedForUser.current = userId;
    setIsDeliveryMode(profile.role === 'delivery');
  }, [session, profile.role]);

  const toggleDeliveryMode = () => {
    if (canAccessDeliveryMode) setIsDeliveryMode(prev => !prev);
  };

  return (
    <DeliveryModeContext.Provider value={{ isDeliveryMode, canAccessDeliveryMode, toggleDeliveryMode }}>
      {children}
    </DeliveryModeContext.Provider>
  );
}

export function useDeliveryMode() {
  const ctx = useContext(DeliveryModeContext);
  if (!ctx) throw new Error('useDeliveryMode must be used within DeliveryModeProvider');
  return ctx;
}
