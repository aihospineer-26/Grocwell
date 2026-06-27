export type Address = {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  pincode: string;
  lat?: number;
  lng?: number;
  isDefault: boolean;
};

export const addresses: Address[] = [
  {
    id: 'a1',
    label: 'Home',
    line1: '221B Baker Street',
    city: 'New Delhi',
    pincode: '110001',
    isDefault: true,
  },
];
