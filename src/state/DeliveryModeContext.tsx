import React, { createContext, useContext, useState } from 'react';
import { useUserProfile } from './UserProfileContext';

type DeliveryModeContextValue = {
  isDeliveryMode: boolean;
  canAccessDeliveryMode: boolean;
  toggleDeliveryMode: () => void;
};

const DeliveryModeContext = createContext<DeliveryModeContextValue | null>(null);

export function DeliveryModeProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useUserProfile();
  const [isDeliveryMode, setIsDeliveryMode] = useState(false);

  const canAccessDeliveryMode = profile.role === 'delivery' || profile.role === 'admin';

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
