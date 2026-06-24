import React, { createContext, useContext, useState } from 'react';
import { Address, addresses } from '../data/addresses';

type LocationContextValue = {
  address: Address;
  setAddress: (address: Address) => void;
};

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<Address>(addresses[0]);

  return (
    <LocationContext.Provider value={{ address, setAddress }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) throw new Error('useLocation must be used within a LocationProvider');
  return context;
}
