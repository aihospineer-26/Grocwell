import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

export type UserRole = 'customer' | 'delivery' | 'admin';

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
};

type UserProfileContextValue = {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
};

const DEMO_PROFILE: UserProfile = {
  name: 'Arjun Sharma',
  email: 'demo@grocewell.app',
  phone: '+91 98765 43210',
  role: 'customer',
};

const UserProfileContext = createContext<UserProfileContextValue | null>(null);

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  const [profile, setProfile] = useState<UserProfile>(DEMO_PROFILE);

  useEffect(() => {
    if (session?.user) {
      setProfile(prev => ({
        ...prev,
        email: session.user.email ?? prev.email,
        name: session.user.user_metadata?.full_name ?? prev.name,
        // app_metadata is server-set only — clients cannot forge this
        role: (session.user.app_metadata?.role as UserRole) ?? 'customer',
      }));
    }
  }, [session]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) throw new Error('useUserProfile must be used within UserProfileProvider');
  return ctx;
}
